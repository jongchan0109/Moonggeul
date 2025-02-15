package com.moonggeul.backend.domain.novel.presentation.dto.response;

import java.time.LocalDateTime;

import com.moonggeul.backend.domain.novel.domain.vo.NovelInfoVo;

import lombok.Getter;

@Getter
public class NovelDetailResponse {

	private final Long novelId;
	private final String content;
	private final String imgUrl;

	private final Integer likeCount;
	private final Integer commentCount;

	private final String category;
	private final Double rating;
	private final String title;

	private final LocalDateTime createdAt;
	private final LocalDateTime lastModifiedAt;

	public NovelDetailResponse(NovelInfoVo novelInfoVo) {
		this.novelId = novelInfoVo.getNovelId();
		this.content = novelInfoVo.getContent();
		this.imgUrl = novelInfoVo.getImgUrl();

		this.likeCount = novelInfoVo.getLikeCount();
		this.commentCount = novelInfoVo.getCommentCount();

		this.category = novelInfoVo.getCategory();
		this.rating = novelInfoVo.getRating();
		this.title = novelInfoVo.getTitle();

		this.createdAt = novelInfoVo.getCreatedAt();
		this.lastModifiedAt = novelInfoVo.getLastModifiedAt();
	}

}
