package com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request;

import com.moonggeul.backend.domain.paragraphcomment.domain.MessageType;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class ChatMessageSaveDto {

    private Long userId;
    private String paragraphId;
    private MessageType type;
    private String writer;
    private String profilePath;
    private String message;
    private String createdAt;

    @Builder
    public ChatMessageSaveDto(Long userId, String paragraphId, MessageType type, String writer, String profilePath, String message, String createdAt) {
        this.userId = userId;
        this.paragraphId = paragraphId;
        this.type = type;
        this.writer = writer;
        this.profilePath = profilePath;
        this.message = message;
        this.createdAt = createdAt;
    }

//    @Builder
//    public static ChatMessageSaveDto createChatMessageSaveDto(ChatMessageSaveDto saveDto){
//        return ChatMessageSaveDto.builder()
//                .type(MessageType.CHAT)
//                .userId(saveDto.getUserId())
//                .roomId(saveDto.getRoomId())
//                .writer(saveDto.getWriter())
//                .createdAt(saveDto.getCreatedAt())
//                .message(saveDto.getMessage())
//                .build();
//    }
}