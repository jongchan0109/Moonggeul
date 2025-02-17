package com.moonggeul.backend.domain.paragraphcomment.presentation.dto.response;

import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request.ChatMessageSaveDto;
import lombok.Getter;

import java.util.List;

@Getter
public class ChatResponse {

    private String content;

    private List<ChatMessageSaveDto> messages;


    public ChatResponse(String content, List<ChatMessageSaveDto> messages) {
        this.content = content;
        this.messages = messages;
    }
}
