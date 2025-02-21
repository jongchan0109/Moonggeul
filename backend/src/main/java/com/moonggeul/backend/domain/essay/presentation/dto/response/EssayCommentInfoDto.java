package com.moonggeul.backend.domain.essay.presentation.dto.response;

import com.moonggeul.backend.domain.essay.domain.vo.EssayCommentInfoVo;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class EssayCommentInfoDto {
    private Long essayCommentId;
    private String content;
    private HostInfoDto hostInfo;
    private Boolean iHost;
    private LocalDateTime createdAt;
    private LocalDateTime lastModifiedAt;


    public EssayCommentInfoDto(EssayCommentInfoVo essayCommentInfoVo, Boolean iHost) {
        this.essayCommentId = essayCommentInfoVo.getEssayCommentId();
        this.content = essayCommentInfoVo.getContent();
        this.hostInfo = new HostInfoDto(essayCommentInfoVo.getHostInfoVO());
        this.createdAt = essayCommentInfoVo.getCreatedAt();
        this.lastModifiedAt = essayCommentInfoVo.getLastModifiedAt();
        this.iHost = iHost;
    }
}
