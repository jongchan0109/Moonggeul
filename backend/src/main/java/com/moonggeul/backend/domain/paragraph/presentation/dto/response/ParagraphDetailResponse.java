package com.moonggeul.backend.domain.paragraph.presentation.dto.response;

import com.moonggeul.backend.domain.paragraph.domain.vo.ParagraphInfoVo;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import java.time.LocalDateTime;
import lombok.Getter;

@Getter
public class ParagraphDetailResponse {
    private final Long paragraphId;
    private final String content;

    private final Integer likeCount;
    private final Integer commentCount;

    private final HostInfo hostInfo;

    private boolean isOwner;
    private boolean isLiked;

    private final LocalDateTime createdAt;
    private final LocalDateTime lastModifiedAt;

    private final Boolean isFinalized;

    private final Boolean isClosed;

    private final Boolean isAdopted;

    public ParagraphDetailResponse(ParagraphInfoVo paragraphInfoVo) {
        this.paragraphId = paragraphInfoVo.getParagraphId();
        this.content = paragraphInfoVo.getContent();
        this.likeCount = paragraphInfoVo.getLikeCount();
        this.commentCount = paragraphInfoVo.getCommentCount();
        this.isFinalized = paragraphInfoVo.getIsFinalized();
        this.isClosed = paragraphInfoVo.getIsClosed();
        this.isAdopted = paragraphInfoVo.getIsAdopted();
        this.createdAt = paragraphInfoVo.getCreatedAt();
        this.lastModifiedAt = paragraphInfoVo.getLastModifiedAt();

        this.hostInfo = new HostInfo(paragraphInfoVo.getUserId(), paragraphInfoVo.getUserNickname(),
            paragraphInfoVo.getUserProfileImgUrl());
    }

    public void checkIsLiked(boolean isLiked) {
        this.isLiked = isLiked;
    }

    public void checkIsOwner(boolean isOwner) {
        this.isOwner = isOwner;
    }

}
