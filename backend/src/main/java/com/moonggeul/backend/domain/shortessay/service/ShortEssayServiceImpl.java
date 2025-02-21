package com.moonggeul.backend.domain.shortessay.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayNotLikedException;
import com.moonggeul.backend.domain.shortessay.presentation.request.CheckShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.CreateShortEssayCoverRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCheckResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCommentResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCoverResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayLikeDeleteNotification;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayLikeNotification;
import com.moonggeul.backend.domain.user.domain.AccountRole;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.global.aop.DeleteNotification;
import com.moonggeul.backend.global.aop.Notify;
import com.moonggeul.backend.global.api.client.ShortEssayClient;
import com.moonggeul.backend.global.api.client.SolarProClient;
import com.moonggeul.backend.global.exception.UserNotFoundException;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssay;
import com.moonggeul.backend.domain.shortessay.domain.ShortEssayComment;
import com.moonggeul.backend.domain.shortessay.domain.ShortEssayLike;
import com.moonggeul.backend.domain.shortessay.domain.repository.ShortEssayCommentRepository;
import com.moonggeul.backend.domain.shortessay.domain.repository.ShortEssayLikeRepository;
import com.moonggeul.backend.domain.shortessay.domain.repository.ShortEssayRepository;
import com.moonggeul.backend.domain.shortessay.domain.vo.ShortEssayCommentInfoVo;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayAlreadyLikedException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayCommentDeletionPermissionException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayCommentNotFoundException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayDeletionPermissionException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayNotFoundException;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayCommentRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.security.JwtTokenProvider;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class ShortEssayServiceImpl implements ShortEssayService {

	private final ShortEssayRepository shortEssayRepository;
	private final ShortEssayCommentRepository shortEssayCommentRepository;
	private final ShortEssayLikeRepository shortEssayLikeRepository;
	private final UserRepository userRepository;
	private final JwtTokenProvider jwtTokenProvider;
	private final ShortEssayClient shortEssayClient;
	private final SolarProClient solarProClient;

	@Value("${solar.pro.api.key}")
	private String API_KEY;

	@Override
	public ShortEssayDetailResponse write(WriteShortEssayRequest writeShortEssayRequest,
		User user) {
		ShortEssay shortEssay = ShortEssay.builder()
			.content(writeShortEssayRequest.getContent())
			.imgUrl(writeShortEssayRequest.getImgUrl())
			.user(user)
			.keywords(getKeywordsOrDefault(writeShortEssayRequest.getKeywords()))
			.currentKeywords(writeShortEssayRequest.getCurrentKeywords())
			.build();

		ShortEssay savedShortEssay = shortEssayRepository.save(shortEssay);
		return createShortEssayDetailResponse(savedShortEssay, user);
	}

	@Transactional(readOnly = true)
	@Override
	public ShortEssayDetailResponse getShortEssay(Long shortEssayId, User user) {
		ShortEssay shortEssay = findById(shortEssayId);
		return createShortEssayDetailResponse(shortEssay, user);
	}

	@Override
	public void delete(Long shortEssayId, User user) {
		ShortEssay shortEssay = findById(shortEssayId);

		if (!shortEssay.getUser().getId().equals(user.getId())) {
			throw ShortEssayDeletionPermissionException.EXCEPTION;
		}
		shortEssayRepository.delete(shortEssay);
	}

	@Transactional(readOnly = true)
	@Override
	public Page<ShortEssayDetailResponse> getShortEssays(String sortRule, String word, Pageable pageable, User user) {

		Page<ShortEssay> shortEssays;

		if (sortRule.equals("latest")) {
			shortEssays = shortEssayRepository.findByContentContainingOrKeywordsContaining(word, pageable);
		} else {
			shortEssays = shortEssayRepository.findAll(pageable);
		}
		return shortEssays.map((shortEssay) -> createShortEssayDetailResponse(shortEssay, user));
	}

	@Override
	public ShortEssayCommentInfoVo comment(Long shortEssayId, WriteShortEssayCommentRequest commentRequest, User user) {
		ShortEssay shortEssay = findById(shortEssayId);

		ShortEssayComment shortEssayComment = ShortEssayComment.builder()
			.shortEssay(shortEssay)
			.user(user)
			.content(commentRequest.getContent())
			.build();

		shortEssay.writeComment(shortEssayComment);

		ShortEssayComment comment = shortEssayCommentRepository.save(shortEssayComment);
		return comment.getShortEssayCommentInfo();
	}

	@Override
	public void deleteComment(Long shortEssayId, Long shortEssayCommentId, User user) {
		ShortEssay shortEssay = shortEssayRepository.findById(shortEssayId)
			.orElseThrow(() -> ShortEssayNotFoundException.EXCEPTION);

		ShortEssayComment shortEssayComment = shortEssayCommentRepository.findById(shortEssayCommentId)
			.orElseThrow(() -> ShortEssayCommentNotFoundException.EXCEPTION);

		if (!shortEssayComment.getUser().getId().equals(user.getId())) {
			throw ShortEssayCommentDeletionPermissionException.EXCEPTION;
		}

		shortEssayCommentRepository.delete(shortEssayComment);
		shortEssay.deleteComment(shortEssayComment);
	}

	@Notify
	@Override
	public ShortEssayLikeNotification like(Long shortEssayId, User user) {
		shortEssayLikeRepository.findByUserIdAndShortEssayId(user.getId(), shortEssayId)
			.ifPresent(like -> {
				throw ShortEssayAlreadyLikedException.EXCEPTION;
			});

		ShortEssay shortEssay = findById(shortEssayId);
		ShortEssayLike shortEssayLike = ShortEssayLike.builder()
			.user(user)
			.shortEssay(shortEssay)
			.build();

		shortEssayLikeRepository.save(shortEssayLike);
		shortEssay.like(shortEssayLike);

		User toUser = shortEssay.getUser();

		return new ShortEssayLikeNotification(
			new HostInfo(toUser.getId(), toUser.getNickname(), toUser.getProfileImgUrl()),
			new HostInfo(user.getId(), user.getNickname(),
				user.getProfileImgUrl()), NotificationType.LIKE, TargetType.SHORT_ESSAY, shortEssay.getId());
	}

	@DeleteNotification
	@Override
	public ShortEssayLikeDeleteNotification unlike(Long shortEssayId, User user) {
		ShortEssayLike shortEssayLike = shortEssayLikeRepository.findByUserIdAndShortEssayId(
			user.getId(), shortEssayId).orElseThrow(() -> ShortEssayNotLikedException.EXCEPTION);
		shortEssayLikeRepository.delete(shortEssayLike);
		ShortEssay shortEssay = findById(shortEssayId);
		shortEssay.deleteLike(shortEssayLike);

		user = userRepository.findById(user.getId()).orElseThrow(() -> UserNotFoundException.EXCEPTION);

		return ShortEssayLikeDeleteNotification
			.builder()
			.sender(new HostInfo(user.getUserInfo()))
			.receiver(new HostInfo(shortEssay.getUser().getUserInfo()))
			.targetId(shortEssay.getId())
			.build();
	}

	@Override
	public List<ShortEssayDetailResponse> getShortEssayShorts(Long currentShortEssayId, int size,
		String direction, User user) {

		boolean isNext = "next".equalsIgnoreCase(direction);

		Pageable pageable = isNext ?
			PageRequest.of(0, size, Sort.by(Sort.Order.desc("id"))) :
			PageRequest.of(0, size, Sort.by(Sort.Order.asc("id")));

		Page<ShortEssay> pages;

		if (currentShortEssayId == null) {
			pages = shortEssayRepository.findAll(pageable);
		} else {
			if (isNext) {
				pages = shortEssayRepository.findByIdLessThan(currentShortEssayId, pageable);
			} else {
				pages = shortEssayRepository.findByIdGreaterThan(currentShortEssayId, pageable);
			}
		}
		List<ShortEssay> shortEssays = new ArrayList<>(pages.getContent());

		if (shortEssays.size() < size) {
			Page<ShortEssay> additionalShortEssays;
			if (isNext) {
				additionalShortEssays = shortEssayRepository.findAll(
					PageRequest.of(0, size - shortEssays.size(), Sort.by(Sort.Order.desc("id"))));
			} else {
				additionalShortEssays = shortEssayRepository.findAll(
					PageRequest.of(0, size - shortEssays.size(), Sort.by(Sort.Order.asc("id"))));
			}
			shortEssays.addAll(additionalShortEssays.getContent());
		}

		// 데이터 반환
		return shortEssays.stream()
			.map(shortEssay -> createShortEssayDetailResponse(
				shortEssay, user))
			.collect(Collectors.toList());
	}

	@Override
	public Page<ShortEssayDetailResponse> getUserShortEssays(Long userId, Pageable pageable, User currentUser) {
		userRepository.findById(userId).orElseThrow(() -> UserNotFoundException.EXCEPTION);
		Page<ShortEssay> shortEssays = shortEssayRepository.findAllByUserId(userId, pageable);
		return shortEssays.map(shortEssay -> createShortEssayDetailResponse(shortEssay, currentUser));
	}

	@Override
	public Slice<ShortEssayCommentResponse> getComments(Long shortEssayId, Pageable pageable, User user) {
		Slice<ShortEssayComment> comments = shortEssayCommentRepository.findAllByShortEssayId(shortEssayId,
			pageable);

		return comments.map(comment -> {
			ShortEssayCommentResponse response = new ShortEssayCommentResponse(
				comment.getShortEssayCommentInfo());
			response.checkOwner(user.getId().equals(comment.getUser().getId()));
			return response;
		});
	}

	@Override
	public Page<ShortEssayDetailResponse> getShortEssaysKeyword(String sortRule, String keyword,
		Pageable pageable, User user) {
		Page<ShortEssay> shortEssays = shortEssayRepository.findByKeywordsExactMatch(keyword, pageable);
		return shortEssays.map((shortEssay) -> createShortEssayDetailResponse(shortEssay, user));
	}

	@Override
	public List<ShortEssayDetailResponse> getShortEssays(Pageable pageable) {
		return shortEssayRepository.findAllByOrderByCreatedAtDesc(pageable)
			.stream()
			.map(shortEssay -> createShortEssayDetailResponse(shortEssay, null))
			.collect(Collectors.toList());
	}

	@Override
	public ShortEssayCoverResponse createShortEssayCover(CreateShortEssayCoverRequest createShortEssayCoverRequest,
		User user) {

		Map<String, Object> map = new ConcurrentHashMap<>();
		Map<String, Object> workflow = new HashMap<>();

		Map<String, Object> request = new HashMap<>();

		request.put("model", "solar-1-mini-chat");  // 필수 값
		List<Map<String, String>> messages = new ArrayList<>();
		messages.add(Map.of("role", "system", "content", "You are a helpful assistant."));
		String message = createShortEssayCoverRequest.getPrompt() + "\n 위의 문장을 영어로 번역해줘";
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

		String prompt = translateMessage == null ? createShortEssayCoverRequest.getPrompt() : translateMessage;

		workflow.put("prompt", prompt);
		String token = jwtTokenProvider.generateAccessToken(user.getId(), AccountRole.USER);
		workflow.put("accessToken", token);

		map.put("workflow", workflow);

		response = shortEssayClient.createCover(map);

		Map<String, Object> data = (Map<String, Object>)response.get("data");
		return new ShortEssayCoverResponse((String)data.get("imageUrl"));
	}

	@Override
	public ShortEssayCheckResponse checkValid(CheckShortEssayRequest checkShortEssayRequest) {

		String prompt = String.format(
			"주어진 텍스트에서 각 키워드가 어떻게 표현되었는지 분석하고 정확히 아래 JSON 형식으로만 응답하세요:\n" +
				"{\"direct\": [], \"metaphorical\": []}\n\n" +
				"텍스트: \"%s\"\n" +
				"키워드: %s\n\n" +
				"- direct: 키워드가 그대로 또는 활용형으로 사용된 경우\n" +
				"- metaphorical: 키워드의 의미가 다른 표현으로 간접 표현된 경우",
			checkShortEssayRequest.getContent(), String.join(", ", checkShortEssayRequest.getCurrentKeywords())
		);

		Map<String, Object> request = new HashMap<>();
		request.put("model", "solar-1-mini-chat");
		request.put("messages", List.of(
			Map.of("role", "system", "content", "정확한 JSON 형식으로만 응답하세요."),
			Map.of("role", "user", "content", prompt)
		));


		Map<String, Object> chat = solarProClient.chat("Bearer " + API_KEY, request);

		List<String> validKeywords = new ArrayList<>();

		ObjectMapper objectMapper = new ObjectMapper();

		// choices에서 응답 메시지 추출
		if (chat.containsKey("choices") && chat.get("choices") instanceof List) {
			List<Map<String, Object>> choices = (List<Map<String, Object>>) chat.get("choices");
			if (!choices.isEmpty()) {
				Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
				if (message != null && message.containsKey("content")) {
					try {
						// content가 String이므로 JSON으로 파싱
						String contentJson = (String) message.get("content");
						Map<String, Object> content = objectMapper.readValue(contentJson, Map.class);

						// "direct"와 "metaphorical" 키의 값을 추출하여 리스트에 추가
						if (content.containsKey("direct") && content.get("direct") instanceof List) {
							validKeywords.addAll((List<String>) content.get("direct"));
						}
						if (content.containsKey("metaphorical") && content.get("metaphorical") instanceof List) {
							validKeywords.addAll((List<String>) content.get("metaphorical"));
						}
					} catch (Exception e) {
						e.printStackTrace();
					}
				}
			}
		}


		// 결과 확인
		System.out.println("Valid Keywords: " + validKeywords);

		return new ShortEssayCheckResponse(validKeywords);
	}

	private ShortEssay findById(Long shortEssayId) {
		return shortEssayRepository.findById(shortEssayId).orElseThrow(() -> ShortEssayNotFoundException.EXCEPTION);
	}

	private ShortEssayDetailResponse createShortEssayDetailResponse(ShortEssay savedShortEssay, User user) {
		ShortEssayDetailResponse shortEssayDetailResponse = new ShortEssayDetailResponse(
			savedShortEssay.getShortEssayInfo());
		if (user != null) {
			shortEssayDetailResponse.checkIsOwner(
				user.getId().equals(shortEssayDetailResponse.getHostInfo().getUserId()));
			shortEssayDetailResponse.checkIsLiked(
				shortEssayLikeRepository.existsByShortEssayIdAndUserId(savedShortEssay.getId(),
					user.getId()));
		}
		return shortEssayDetailResponse;
	}

	private List<String> getKeywordsOrDefault(List<String> keywords) {
		return keywords == null ? new ArrayList<>() : keywords;
	}
}
