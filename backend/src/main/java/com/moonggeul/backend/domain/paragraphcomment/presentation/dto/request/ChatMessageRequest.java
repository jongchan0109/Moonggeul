package com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request;

import com.moonggeul.backend.domain.paragraphcomment.domain.MessageType;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ChatMessageRequest {

    private String paragraphId;
    private String message;
    private MessageType messageType;

}
