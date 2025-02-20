package com.moonggeul.backend.domain.paragraph.service;

import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphTimeEndException;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphLikeNotification;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphUnlikeDeleteNotification;
import com.moonggeul.backend.domain.paragraphcomment.service.ChatWriteBackScheduling;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.global.aop.DeleteNotification;
import com.moonggeul.backend.global.aop.Notify;
import com.moonggeul.backend.global.api.client.SolarProClient;
import com.moonggeul.backend.global.exception.UserNotFoundException;
import com.moonggeul.backend.global.utils.user.UserUtils;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.repository.NovelRepository;
import com.moonggeul.backend.domain.novel.exception.NovelIsEndException;
import com.moonggeul.backend.domain.novel.exception.NovelNotFoundException;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.ParagraphLike;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphLikeRepository;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphAlreadyLikedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphIsClosedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphIsFinalizedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphNotFoundException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphNotLikedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphNotOwnerException;
import com.moonggeul.backend.domain.paragraph.presentation.dto.request.ParagraphWriteRequest;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphDetailResponse;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphIdResponse;
import com.moonggeul.backend.domain.user.domain.User;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@Service
@RequiredArgsConstructor
public class ParagraphServiceImpl implements ParagraphService {

	private final ParagraphRepository paragraphRepository;
	private final NovelRepository novelRepository;
	private final ParagraphLikeRepository paragraphLikeRepository;
	private final UserUtils userUtils;
	private final ChatWriteBackScheduling chatWriteBackScheduling;
	private final UserRepository userRepository;

	private final SolarProClient solarProClient;

	@Value("${solar.pro.api.key}")
	private String API_KEY;

	@Value("${moonggeul.ai.id}")
	private Long aiId;

	@Override
	public ParagraphDetailResponse startParagraph(Long novelId, User user) {
		Novel novel = novelRepository.findById(novelId)
			.orElseThrow(() -> NovelNotFoundException.EXCEPTION);

		if (novel.getIsEnd()) {
			throw NovelIsEndException.EXCEPTION;
		}

		int currentMinute = LocalTime.now().getMinute();

		if (currentMinute % 10 >= 5) {
			throw ParagraphTimeEndException.EXCEPTION;
		}

		user = userUtils.getUserById(user.getId());
		Paragraph paragraph = Paragraph.builder()
			.user(user)
			.novel(novel)
			.build();
		paragraph = paragraphRepository.save(paragraph);
		return createResponse(paragraph, user);
	}

	@Override
	public ParagraphDetailResponse writeParagraph(Long paragraphId,
		ParagraphWriteRequest paragraphWriteRequest, User user) {
		Paragraph paragraph = findById(paragraphId);

		if (!paragraph.getUser().getId().equals(user.getId())) {
			throw ParagraphNotOwnerException.EXCEPTION;
		}

		if (paragraph.getIsFinalized()) {
			throw ParagraphIsFinalizedException.EXCEPTION;
		}

		if (paragraph.getIsClosed()) {
			throw ParagraphIsClosedException.EXCEPTION;
		}

		paragraph.write(paragraphWriteRequest.getContent());
		return createResponse(paragraph, user);
	}

	@Notify
	@Override
	public ParagraphLikeNotification like(Long paragraphId, User user) {
		Paragraph paragraph = findById(paragraphId);

		if (paragraphLikeRepository.existsByParagraphAndUser(paragraph, user)) {
			throw ParagraphAlreadyLikedException.EXCEPTION;
		}

		ParagraphLike paragraphLike = new ParagraphLike(paragraph, user);
		paragraphLikeRepository.save(paragraphLike);
		paragraph.addLike(paragraphLike);

		User toUser = paragraph.getUser();

		return new ParagraphLikeNotification(
			new HostInfo(toUser.getId(), toUser.getNickname(), toUser.getProfileImgUrl()),
			new HostInfo(user.getId(), user.getNickname(),
				user.getProfileImgUrl()), NotificationType.LIKE, TargetType.PARAGRAPH,
			paragraph.getId());
	}

	@DeleteNotification
	@Override
	public ParagraphUnlikeDeleteNotification unlike(Long paragraphId, User user) {
		Paragraph paragraph = findById(paragraphId);

		ParagraphLike paragraphLike = paragraphLikeRepository.findByParagraphAndUser(paragraph, user)
			.orElseThrow(() -> ParagraphNotLikedException.EXCEPTION);

		paragraphLikeRepository.delete(paragraphLike);
		paragraph.deleteLike(paragraphLike);

		user = userRepository.findById(user.getId()).orElseThrow(() -> UserNotFoundException.EXCEPTION);

		return ParagraphUnlikeDeleteNotification.builder()
			.sender(new HostInfo(user.getUserInfo()))
			.receiver(new HostInfo(paragraph.getUser().getUserInfo()))
			.targetId(paragraphId)
			.build();

	}

	@Override
	public List<ParagraphDetailResponse> getNovelParagraphs(Long novelId, User user) {
		Novel novel = novelRepository.findById(novelId)
			.orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		List<Paragraph> paragraphs = paragraphRepository.findAdoptedParagraphsByNovelOrderByOldest(
			novel.getId());
		List<ParagraphDetailResponse> responses = new ArrayList<>();
		for (Paragraph paragraph : paragraphs) {
			responses.add(createResponse(paragraph, user));
		}
		return responses;
	}

	@Override
	public Slice<ParagraphIdResponse> getCurrentWritingParagraphs(User user, Pageable pageable) {

		Slice<Paragraph> paragraphs = paragraphRepository.findByIsClosedFalse(pageable);

		return paragraphs.map((paragraph -> new ParagraphIdResponse(paragraph.getId())));
	}

	@Override
	public Page<ParagraphDetailResponse> getParagraphs(Long userId, Pageable pageable, User currentUser) {
		Page<Paragraph> paragraphs = paragraphRepository.findByUserIdAndIsAdoptedFalseAndIsVoteEndTrue(
			userId, pageable);
		return paragraphs.map((paragraph) -> createResponse(paragraph, currentUser));
	}

	// @Scheduled(cron = "0 5,15,25,35,45,55 * * * *")
	public void timeout() {

		List<Paragraph> paragraphs = paragraphRepository.findTopParagraphByLikesNotEnded();

		if (paragraphs.isEmpty()) {

			Novel novel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
			List<Paragraph> finds = paragraphRepository.findAdoptedParagraphs(novel.getId());

			StringBuilder sb = new StringBuilder();

			for (Paragraph find : finds) {
				sb.append(find.getContent()).append("\n");
			}

			String content = chatWithSolarPro(sb.toString(), novel.getCategory());

			System.out.println(content);

			Paragraph paragraph = Paragraph.builder()
				.user(userRepository.findById(aiId).orElseThrow(() -> UserNotFoundException.EXCEPTION))
				.novel(novel)
				.build();
			paragraph.write(content);
			paragraphRepository.save(paragraph);
		}

		paragraphRepository.deleteAllByIsFinalizedFalse();
		chatWriteBackScheduling.writeBack();
		paragraphRepository.updateAllParagraphsToClosed();
	}

	// @Scheduled(cron = "0 0,10,20,40,50 * * * *")
	public void adapt() {

		List<Paragraph> paragraphs = paragraphRepository.findTopParagraphByLikesNotEnded();

		Paragraph paragraph = paragraphs.getFirst();
		paragraph.adapt();
		paragraphRepository.endVotingForAll();
	}

	private String chatWithSolarPro(String message, String category) {
		Map<String, Object> request = new HashMap<>();

		StringBuffer sb = new StringBuffer();
		sb.append("아래 내용을 참고해서 다음에 이어질 글 200자를 생성해줘").append("\n");
		sb.append("[주제]: ").append(category).append("\n");
		sb.append("[내용]: ").append(message).append("\n");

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

	private ParagraphDetailResponse createResponse(Paragraph paragraph, User user) {
		ParagraphDetailResponse paragraphDetailResponse = new ParagraphDetailResponse(
			paragraph.getInfo());
		paragraphDetailResponse.checkIsOwner(paragraph.getUser().getId().equals(user.getId()));
		paragraphDetailResponse.checkIsLiked(
			paragraphLikeRepository.existsByParagraphAndUser(paragraph, user));
		return paragraphDetailResponse;
	}

	private Paragraph findById(Long paragraphId) {
		return paragraphRepository.findById(paragraphId)
			.orElseThrow(() -> ParagraphNotFoundException.EXCEPTION);
	}
}
