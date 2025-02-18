package com.moonggeul.backend.domain.paragraphcomment.service;

import com.moonggeul.backend.domain.essay.exception.EssayNotFoundException;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayCommentRequest;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphLikeRepository;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.domain.paragraphcomment.domain.MessageType;
import com.moonggeul.backend.domain.paragraphcomment.domain.ParagraphComment;
import com.moonggeul.backend.domain.paragraphcomment.domain.repository.ParagraphCommentRepository;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request.ChatMessageRequest;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request.ChatMessageSaveDto;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.response.ChatResponse;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.redis.pub.RedisPublisher;
import com.moonggeul.backend.global.security.JwtTokenProvider;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import com.moonggeul.backend.global.utils.user.UserUtils;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ZSetOperations;
import org.springframework.data.redis.listener.ChannelTopic;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatRedisCacheService {

    public static final String CHAT_SORTED_SET_ = "CHAT_SORTED_SET_";
    public static final String WRITE_SORTED_SET_ = "WRITE_SORTED_SET_";
    public static final String NEW_CHAT = "NEW_CHAT";
    private final RedisTemplate<String, Object> redisTemplate;
    private final RedisTemplate<String, ChatMessageSaveDto> chatRedisTemplate;
    private ZSetOperations<String, ChatMessageSaveDto> zSetOperations;
    private final RedisPublisher redisPublisher;
    private final ChannelTopic channelTopic;
    private final JwtTokenProvider jwtTokenProvider;
    private final ParagraphRepository paragraphRepository;
    private final ParagraphCommentRepository paragraphCommentRepository;
    private final UserUtils userUtils;
    private final SecurityUtils securityUtils;
    private final ParagraphLikeRepository paragraphLikeRepository;

    @PostConstruct
    private void init() {
        zSetOperations = chatRedisTemplate.opsForZSet();
    }

    public void publish(String token, ChatMessageRequest chatMessageRequest) {

        String accessToken = jwtTokenProvider.resolveTokenWeb(token);

        jwtTokenProvider.validateToken(accessToken);

        Long currentUserId = jwtTokenProvider.getUserId(accessToken);
        log.info("userId=={}", currentUserId);

        ChatMessageSaveDto message = makeMessageDto(chatMessageRequest,currentUserId);

        redisPublisher.publish(channelTopic,message);

        if (chatMessageRequest.getMessageType() == MessageType.CHAT) {
            addChat(message);
        }else {
            addWrite(message);
        }

    }

    //redis chat data 삽입
    public void addChat(ChatMessageSaveDto message) {
        redisTemplate.opsForZSet().add(CHAT_SORTED_SET_ + message.getParagraphId(), message, changeLocalDateTimeToDouble(message.getCreatedAt()));
        redisTemplate.opsForZSet().add(NEW_CHAT, message, changeLocalDateTimeToDouble(message.getCreatedAt()));

    }

    public void addWrite(ChatMessageSaveDto message) {
        redisTemplate.opsForZSet().add(WRITE_SORTED_SET_ + message.getParagraphId(), message, changeLocalDateTimeToDouble(message.getCreatedAt()));
    }

    //채팅 데이터 생성일자 Double 형으로 형변환
    public Double changeLocalDateTimeToDouble(String createdAt) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss.SSS");
        LocalDateTime localDateTime = LocalDateTime.parse(createdAt, formatter);
        return ((Long) localDateTime.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()).doubleValue();
    }

    @Transactional
    public ChatResponse getChatsFromRedis(Long paragraphId) {
        Long userId = securityUtils.getCurrentUserId();

        Paragraph paragraph = paragraphRepository.findById(paragraphId)
                .orElseThrow(() -> new IllegalArgumentException("해당 paragraphId가 존재하지 않습니다: " + paragraphId));

        boolean isFinalized = paragraph.getIsFinalized();
        boolean isLiked = paragraphLikeRepository.existsByParagraphAndUser(paragraph, userUtils.getUserById(userId));
        int likeCount = paragraph.getLikeNum();

        if (isFinalized) {
            List<ChatMessageSaveDto> dbChatMessages = paragraphCommentRepository.findByParagraphIdOrderByCreatedAtAsc(paragraphId)
                    .stream()
                    .map(this::convert) // Entity -> DTO 변환
                    .toList();

            return new ChatResponse(paragraph.getContent(), paragraph.getUser().getId(), isLiked, likeCount, dbChatMessages);
        }

        Set<ChatMessageSaveDto> chatMessageSaveDtoSet = zSetOperations.range(CHAT_SORTED_SET_ + paragraphId, 0, -1);
        Set<ChatMessageSaveDto> s = zSetOperations.reverseRange(WRITE_SORTED_SET_ + paragraphId, 0, 0);
        List<ChatMessageSaveDto> chatMessageSaveDtos = new ArrayList<>(chatMessageSaveDtoSet);

        if (s.isEmpty()) {
            return new ChatResponse("", paragraph.getUser().getId(), isLiked, likeCount, chatMessageSaveDtos);
        }

        ChatMessageSaveDto next = s.iterator().next();
        return new ChatResponse(next.getMessage(), next.getUserId(), isLiked, likeCount, chatMessageSaveDtos);
    }

    @Transactional
    public void createParagraphComment(Long paragraphId, CreateEssayCommentRequest createEssayCommentRequest) {

        User user = userUtils.getUserFromSecurityContext();

        Paragraph paragraph = queryParagraph(paragraphId);

        ParagraphComment essayComment = makeParagraphComment(user, paragraph, createEssayCommentRequest.getContent());

        paragraphCommentRepository.save(essayComment);
    }

    @Transactional
    public void deleteParagraphComment(Long commentId) {

        Long currentUserId = securityUtils.getCurrentUserId();

        ParagraphComment paragraphComment = queryParagraphComment(commentId);

        paragraphComment.validUserIsHost(currentUserId);

        paragraphCommentRepository.delete(paragraphComment);
    }


    private ChatMessageSaveDto makeMessageDto(ChatMessageRequest chatMessageRequest, Long userId) {
        return ChatMessageSaveDto.builder()
                .paragraphId(chatMessageRequest.getParagraphId())
                .type(chatMessageRequest.getMessageType())
                .message(chatMessageRequest.getMessage())
                .userId(userId)
                .createdAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss.SSS")))
                .build();
    }

    private ChatMessageSaveDto convert(ParagraphComment paragraphComment) {
        return ChatMessageSaveDto.builder()
                .paragraphId(String.valueOf(paragraphComment.getParagraph().getId()))
                .message(paragraphComment.getMessage())
                .type(MessageType.CHAT)
                .userId(paragraphComment.getUser().getId())
                .createdAt(paragraphComment.getCreatedAt())
                .build();
    }

    public Paragraph queryParagraph(Long id) {
        return paragraphRepository
                .findById(id)
                .orElseThrow(()-> EssayNotFoundException.EXCEPTION);
    }

    public ParagraphComment queryParagraphComment(Long id) {
        return paragraphCommentRepository
                .findById(id)
                .orElseThrow(()-> EssayNotFoundException.EXCEPTION);
    }

    private ParagraphComment makeParagraphComment(User user,Paragraph paragraph, String content) {

        return ParagraphComment.builder()
                .paragraph(paragraph)
                .user(user)
                .message(content)
                .createdAt(LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm:ss.SSS")))
                .build();
    }

}