package com.moonggeul.backend.domain.paragraphcomment.presentation.dto.response;

import com.moonggeul.backend.domain.essay.presentation.dto.response.HostInfoDto;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request.ChatMessageSaveDto;
import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Getter;

import java.util.List;

@Getter
public class ChatResponse {

    private String content;
    private Long userId;
    private boolean isLiked;
    private int likeCount;
    private List<ChatMessageSaveDto> messages;

    public ChatResponse(String content, List<ChatMessageSaveDto> messages) {
        this.content = content;
        this.messages = messages;
    }

    public ChatResponse(String content, Long userId,boolean isLiked, int likeCount, List<ChatMessageSaveDto> messages) {
        this.content = content;
        this.userId = userId;
        this.isLiked = isLiked;
        this.likeCount = likeCount;
        this.messages = messages;
    }
}
