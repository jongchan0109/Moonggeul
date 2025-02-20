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
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import com.moonggeul.backend.domain.novel.presentation.dto.request.CreateNovelCommentRequest;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelBriefResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelCommentInfoDto;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.TodayKeywordResponse;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.domain.shortessay.presentation.request.CreateShortEssayCoverRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCoverResponse;
import com.moonggeul.backend.domain.user.domain.AccountRole;
import com.moonggeul.backend.global.api.client.NovelClient;
import com.moonggeul.backend.global.api.client.SolarProClient;
import com.moonggeul.backend.global.security.JwtTokenProvider;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import com.moonggeul.backend.global.utils.user.UserUtils;

import org.springframework.beans.factory.annotation.Value;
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
	private final SolarProClient solarProClient;

	private final JwtTokenProvider jwtTokenProvider;

	@Value("${solar.pro.api.key}")
	private String API_KEY;

	@Value("${moonggeul.ai.id}")
	private Long aiId;


	@Scheduled(cron = "0 0 0,4,8,12,16,20 * * *")
	public void createNovel() {
		User aiUser = userUtils.getUserById(aiId); // AI 유저

		Novel beforeNovel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		beforeNovel.endTime();

		NovelCategory category = getCategory();

		Novel novel = Novel.builder()
			.isEnd(false)
			.category(category.getValue())
			.title(null)
			.imgUrl(null)
			.build();
		novelRepository.save(novel);

		String content = chatWithSolarPro(novel.getCategory());

		Paragraph paragraph = Paragraph.builder()
			.novel(novel)
			.user(aiUser).build();
		paragraph.write(content);
		paragraph.adapt();
		paragraph.timeAnd();
		paragraph.voteEnd();

		paragraphRepository.save(paragraph);
	}

	@Scheduled(cron = "0 1 0,4,8,12,16,20 * * *")
	public void createNovelTitle() {

		List<Novel> novels = novelRepository.findByTitleIsNullAndIsEndTrue();
		for (Novel novel : novels) {
			String title = createTitle(novel);
			novel.writeNovelTitle(title);
		}
	}

	@Scheduled(cron = "0 0 0,4,8,12,16,20 * * *")
	public void createNovelCover () {

		User aiUser = userUtils.getUserById(aiId);

		List<Novel> novels = novelRepository.findByTitleIsNullAndIsEndTrue();
		for (Novel novel : novels) {
			Map<String, Object> map = new ConcurrentHashMap<>();
			Map<String, Object> workflow = new HashMap<>();

			Map<String, Object> request = new HashMap<>();

			request.put("model", "solar-1-mini-chat");  // 필수 값
			List<Map<String, String>> messages = new ArrayList<>();
			messages.add(Map.of("role", "system", "content", "You are a helpful assistant."));
			String message = novel.getTitle() + "\n 위의 문장을 영어로 번역해줘";
			messages.add(Map.of("role", "user", "content", message));
			request.put("messages", messages);

			Map<String, Object> response = solarProClient.chat("Bearer " + API_KEY, request);

			// 응답 데이터 추출
			List<Map<String, Object>> choices = (List<Map<String, Object>>)response.get("choices");

			String translateMessage = null;
			if (choices != null && !choices.isEmpty()) {
				// 각 choice에서 'message' 부분을 추출하고, 그 안의 'content'를 String으로 반환
				Map<String, Object> firstChoice = choices.get(0);
				Map<String, Object> messageObj = (Map<String, Object>)firstChoice.get("message");
				translateMessage = (String)messageObj.get("content");  // 올바른 키로 'content'를 가져옴
			}

			String prompt = translateMessage == null ? novel.getTitle() : translateMessage;

			workflow.put("prompt", prompt);
			String token = jwtTokenProvider.generateAccessToken(aiUser.getId(), AccountRole.USER);
			workflow.put("accessToken", token);

			map.put("workflow", workflow);
			response = novelClient.createNovelCover(map);

			Map<String, Object> data = (Map<String, Object>)response.get("data");
			novel.writeNovelCover((String)data.get("imageUrl"));
		}

	}


	private String chatWithSolarPro(String category) {
		Map<String, Object> request = new HashMap<>();

		StringBuffer sb = new StringBuffer();
		sb.append("아래 주제의 어울리는 소설의 시작 부 200자 작성해줘").append("\n");
		sb.append("[주제]: ").append(category).append("\n");

		// 요청 데이터 설정
		request.put("model", "solar-1-mini-chat");  // 필수 값
		List<Map<String, String>> messages = new ArrayList<>();
		messages.add(Map.of("role", "system", "content", "You are a helpful assistant."));
		messages.add(Map.of("role", "user", "content", sb.toString()));
		request.put("messages", messages);

		// API 호출
		Map<String, Object> response = solarProClient.chat("Bearer " + API_KEY, request);

		// 응답 데이터 추출
		List<Map<String, Object>> choices = (List<Map<String, Object>>)response.get("choices");
		if (choices != null && !choices.isEmpty()) {
			// 각 choice에서 'message' 부분을 추출하고, 그 안의 'content'를 String으로 반환
			Map<String, Object> firstChoice = choices.get(0);
			Map<String, Object> messageObj = (Map<String, Object>)firstChoice.get("message");
			return (String)messageObj.get("content");  // 올바른 키로 'content'를 가져옴
		}

		return "응답을 가져오지 못했습니다.";
	}

	private String createTitle(Novel novel) {
		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphsByNovelOrderByOldest(novel.getId());

		StringBuilder contents = new StringBuilder();

		for (Paragraph paragraph : paragraphs) {
			contents.append(paragraph.getContent());
			contents.append("\n");
		}

		Map<String, Object> request = new HashMap<>();

		StringBuffer sb = new StringBuffer();
		sb.append("아래 내용을 참고 소설의 제목을 작성해줘").append("\n");
		sb.append("출력 형식은 그냥 제목만 작성하면 되 따옴표 없이 제목만 출력해줘").append("\n");
		sb.append("[주제]: ").append(novel.getCategory()).append("\n");
		sb.append("[내용]: ").append(contents).append("\n");

		// 요청 데이터 설정
		request.put("model", "solar-1-mini-chat");  // 필수 값
		List<Map<String, String>> messages = new ArrayList<>();
		messages.add(Map.of("role", "system", "content", "You are a helpful assistant."));
		messages.add(Map.of("role", "user", "content", sb.toString()));
		request.put("messages", messages);

		// API 호출
		Map<String, Object> response = solarProClient.chat("Bearer " + API_KEY, request);

		// 응답 데이터 추출
		List<Map<String, Object>> choices = (List<Map<String, Object>>)response.get("choices");
		if (choices != null && !choices.isEmpty()) {
			// 각 choice에서 'message' 부분을 추출하고, 그 안의 'content'를 String으로 반환
			Map<String, Object> firstChoice = choices.get(0);
			Map<String, Object> messageObj = (Map<String, Object>)firstChoice.get("message");
			return (String)messageObj.get("content");  // 올바른 키로 'content'를 가져옴
		}

		return "응답을 가져오지 못했습니다.";
	}


	@Scheduled(cron = "0 5 0,4,8,12,16,20 * * *")
	public String createCover(Novel novel, User aiUser) {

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
