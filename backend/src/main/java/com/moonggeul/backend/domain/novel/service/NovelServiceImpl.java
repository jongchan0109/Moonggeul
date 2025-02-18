package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.image.service.ImageUtils;
import com.moonggeul.backend.domain.novel.domain.NovelComment;
import com.moonggeul.backend.domain.novel.domain.NovelLike;
import com.moonggeul.backend.domain.novel.domain.repository.NovelCommentRepository;
import com.moonggeul.backend.domain.novel.domain.repository.NovelLikeRepository;
import com.moonggeul.backend.domain.novel.exception.NovelCommentNotFoundException;
import com.moonggeul.backend.domain.novel.exception.NovelLikeAlreadyExistsException;
import com.moonggeul.backend.domain.novel.exception.NovelLikeNotFoundException;
import com.moonggeul.backend.domain.novel.exception.NovelNotFoundException;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.moonggeul.backend.domain.novel.presentation.dto.request.CreateNovelCommentRequest;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelBriefResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelCommentInfoDto;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.TodayKeywordResponse;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.global.api.client.NovelClient;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import com.moonggeul.backend.global.utils.user.UserUtils;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.NovelCategory;
import com.moonggeul.backend.domain.novel.domain.repository.NovelRepository;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelListResponse;
import com.moonggeul.backend.domain.user.domain.User;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Transactional
@Service
@RequiredArgsConstructor
public class NovelServiceImpl implements NovelService {

	private final NovelRepository novelRepository;
	private final SecurityUtils securityUtils;
	private final ParagraphRepository paragraphRepository;
	private final UserUtils userUtils;
	private final NovelLikeRepository novelLikeRepository;
	private final NovelCommentRepository novelCommentRepository;
	private final NovelClient novelClient;
	private final ImageUtils imageUtils;

	//@Scheduled(cron = "0 0 0,4,8,12,16,20 * * *")
	@Scheduled(cron = "0 0,30 * * * *")
	public void createNovel() {
		User aiUser = userUtils.getUserById(securityUtils.getCurrentUserId()); // AI 유저

		Novel beforeNovel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		beforeNovel.endTime();

		String title = createTitle(beforeNovel);
		String imgUrl = createCover(beforeNovel, aiUser);
		beforeNovel.writeNovelCover(imgUrl);
		beforeNovel.writeNovelTitle(title);

		NovelCategory category = getCategory();
		Map<String, Object> request = new HashMap<>();
		request.put("category", category.getValue());

		Map<String, Object> response = novelClient.createNovelContent(request);

		String content = (String)response.get("content");

		Novel novel = Novel.builder()
			.category(category.getValue())
			.isEnd(false)
			.title("소설이 만들어지면 자동으로 제목이 생성됩니다")
			.build();
		novelRepository.save(novel);

		Paragraph paragraph = Paragraph.builder()
			.novel(novel)
			.user(aiUser).build();
		paragraph.write(content);
		paragraph.adapt();
		paragraph.timeAnd();
		paragraph.voteEnd();

		paragraphRepository.save(paragraph);
	}

	private String createTitle(Novel novel) {
		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphsByNovelOrderByOldest(novel.getId());

		StringBuilder sb = new StringBuilder();

		for (Paragraph paragraph : paragraphs) {
			sb.append(paragraph.getContent());
			sb.append("\n");
		}

		Map<String, Object> request = new HashMap<>();
		request.put("category", novel.getCategory());
		request.put("content", sb.toString());
		Map<String, Object> response = novelClient.createNovelContent(request);
		return (String)response.get("title");
	}

	private String createCover(Novel novel, User aiUser) {

		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphsByNovelOrderByOldest(novel.getId());

		StringBuilder sb = new StringBuilder();

		for (Paragraph paragraph : paragraphs) {
			sb.append(paragraph.getContent());
			sb.append("\n");
		}

		Map<String, Object> request = new HashMap<>();
		request.put("category", novel.getCategory());
		request.put("title", novel.getTitle());
		request.put("content", sb.toString());

		Map<String, Object> response = novelClient.createNovelCover(request);

		MultipartFile file = (MultipartFile)response.get("file");
		return imageUtils.uploadImage(file, aiUser).getImageUrl();
	}

	private static NovelCategory getCategory() {
		DayOfWeek today = LocalDate.now().getDayOfWeek();
		return switch (today) {
			case MONDAY -> NovelCategory.MON;
			case TUESDAY -> NovelCategory.TUE;
			case WEDNESDAY -> NovelCategory.WED;
			case THURSDAY -> NovelCategory.THU;
			case FRIDAY -> NovelCategory.FRI;
			case SATURDAY -> NovelCategory.SAT;
			case SUNDAY -> NovelCategory.SUN;
		};
	}

	@Override
	public NovelListResponse getNovel(Long novelId, User user) {
		Novel novel = findById(novelId);
		return new NovelListResponse(novel.getNovelInfo());
	}

	@Override
	public Page<NovelListResponse> findAllNovel(PageRequest pageRequest, String sort) {

		Page<Novel> pageNovel;

		if ("likes".equals(sort)) {
			pageNovel = novelRepository.findAllSortedByLikes(pageRequest);
		} else {
			pageNovel = novelRepository.findByIsEndTrueOrderByLastModifiedAtDesc(pageRequest);
		}

		return pageNovel.map(novel -> new NovelListResponse(novel.getNovelInfo()));
	}

	@Override
	public Page<NovelListResponse> findMyAdoptedNovel(PageRequest pageRequest) {

		Long currentUserId = securityUtils.getCurrentUserId();

		Page<Long> novelIdPage = paragraphRepository.findMyAdoptedNovelIds(currentUserId, pageRequest);

		Page<Novel> pageNovel = novelRepository.findNovelsByIds(novelIdPage.getContent(), pageRequest);

		return pageNovel.map(novel -> new NovelListResponse(novel.getNovelInfo()));
	}

	@Override
	public NovelDetailResponse getNovelDetail(Long novelId, User user) {

		Novel novel = findById(novelId);

		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphs(novelId);

		return getNovelResponse(novel, paragraphs, user);
	}

	@Override
	public NovelDetailResponse getCurrentNovel(User user) {

		Novel novel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphs(novel.getId());
		return getNovelResponse(novel, paragraphs, user);
	}

	@Override
	@Transactional
	public NovelBriefResponse likeNovel(Long novelId) {
		User user = userUtils.getUserFromSecurityContext();

		Novel novel = findById(novelId);

		if (novelLikeRepository.existsByNovelAndUser(novel, user)) {
			throw NovelLikeAlreadyExistsException.EXCEPTION;
		}

		NovelLike novelLike = makeNovelLike(novel, user);

		novelLikeRepository.save(novelLike);

		return getNovelBriefResponse(novel, user.getId());
	}

	@Override
	@Transactional
	public NovelBriefResponse unlikeNovel(Long essayId) {
		User user = userUtils.getUserFromSecurityContext();
		Novel novel = findById(essayId);

		if (!novelLikeRepository.existsByNovelAndUser(novel, user)) {
			throw NovelLikeNotFoundException.EXCEPTION;
		}

		novelLikeRepository.deleteByNovelAndUser(novel, user);

		return getNovelBriefResponse(novel, user.getId());
	}

	@Transactional
	@Override
	public void createNovelComment(Long novelId, CreateNovelCommentRequest createNovelCommentRequest) {

		User user = userUtils.getUserFromSecurityContext();

		Novel novel = findById(novelId);

		NovelComment novelComment = makeNovelComment(user, novel, createNovelCommentRequest.getContent());

		novelCommentRepository.save(novelComment);
	}

	@Transactional
	@Override
	public void deleteNovelComment(Long commentId) {

		Long currentUserId = securityUtils.getCurrentUserId();

		NovelComment novelComment = queryNovelComment(commentId);

		novelComment.validUserIsHost(currentUserId);

		novelCommentRepository.delete(novelComment);
	}

	@Transactional
	@Override
	public Slice<NovelCommentInfoDto> findAllNovelComment(PageRequest pageRequest) {

		Long currentUserId = securityUtils.getCurrentUserId();

		Slice<NovelComment> sliceNovelComments = novelCommentRepository.findSliceByOrderByCreatedAtDesc(pageRequest);

		return sliceNovelComments.map(novelComment ->
			new NovelCommentInfoDto(novelComment.getNovelCommentInfoVo(), novelComment.checkUserIsHost(currentUserId)));
	}

	@Override
	public TodayKeywordResponse getTodayKeyword() {
		NovelCategory category = getCategory();
		return new TodayKeywordResponse(category.getValue());
	}

	@Override
	public Page<NovelListResponse> findAllByCategory(Pageable pageable, String category, User user) {
		Page<Novel> novels = novelRepository.findByCategory(category, pageable);
		return novels.map(novel -> new NovelListResponse(novel.getNovelInfo()));

	}

	@Override
	public Page<NovelListResponse> findAllByWord(Pageable pageable, String word, User user) {
		Page<Novel> novels = novelRepository.findByWord(word, pageable);
		return novels.map(novel -> new NovelListResponse(novel.getNovelInfo()));
	}

	@Override
	public Page<NovelListResponse> findByUserId(Pageable pageable, Long userId) {
		Page<Long> novelIdPage = paragraphRepository.findMyAdoptedNovelIds(userId, pageable);

		Page<Novel> pageNovel = novelRepository.findNovelsByIds(novelIdPage.getContent(), pageable);

		return pageNovel.map(novel -> new NovelListResponse(novel.getNovelInfo()));
	}

	private boolean checkLike(Novel novel, Long currentUserId) {
		User user = userUtils.getUserById(currentUserId);
		return novelLikeRepository.existsByNovelAndUser(novel, user);
	}

	private Novel findById(Long novelId) {
		return novelRepository.findById(novelId).orElseThrow(() -> NovelNotFoundException.EXCEPTION);
	}

	private NovelDetailResponse getNovelResponse(Novel novel, List<Paragraph> paragraphs, User user) {
		return new NovelDetailResponse(
			novel.getNovelInfo(),
			paragraphs,
			checkLike(novel, user.getId()));
	}

	private NovelLike makeNovelLike(Novel novel, User user) {

		return NovelLike.builder()
			.novel(novel)
			.user(user)
			.build();
	}

	private NovelComment makeNovelComment(User user, Novel novel, String content) {

		return NovelComment.builder()
			.novel(novel)
			.user(user)
			.content(content)
			.build();
	}

	private NovelBriefResponse getNovelBriefResponse(Novel novel, Long currentUserId) {
		return new NovelBriefResponse(
			novel.getNovelInfo(),
			novel.getLikeNum(),
			novel.getCommentNum(),
			checkLike(novel, currentUserId));
	}

	private NovelComment queryNovelComment(Long id) {
		return novelCommentRepository
			.findById(id)
			.orElseThrow(() -> NovelCommentNotFoundException.EXCEPTION);
	}

}
