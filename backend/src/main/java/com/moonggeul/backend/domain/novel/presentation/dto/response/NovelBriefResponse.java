package com.moonggeul.backend.domain.novel.presentation.dto.response;

import com.moonggeul.backend.domain.novel.domain.vo.NovelInfoVo;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class NovelBriefResponse {

    private Long novelId;
    private String imgUrl;

    private Integer likeCount;
    private Integer commentCount;
    private boolean isLiked;

    private  String title;

    private LocalDateTime createdAt;
    private LocalDateTime lastModifiedAt;

    public NovelBriefResponse(NovelInfoVo novelInfoVo, int likeCnt, int commentCnt, boolean checkLike) {

        novelId = novelInfoVo.getNovelId();
        imgUrl = novelInfoVo.getImgUrl();
        title = novelInfoVo.getTitle();
        createdAt = novelInfoVo.getCreatedAt();
        lastModifiedAt = novelInfoVo.getLastModifiedAt();
        likeCount = likeCnt;
        commentCount = commentCnt;
        isLiked = checkLike;
    }

}
