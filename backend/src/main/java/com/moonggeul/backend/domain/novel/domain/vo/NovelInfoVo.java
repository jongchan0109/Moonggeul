package com.moonggeul.backend.domain.novel.domain.vo;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class NovelInfoVo {

	private final Long novelId;
	private final String content;
	private final String imgUrl;

	private final Integer likeCount;
	private final Integer commentCount;

	private final String title;
	private final Boolean isEnd;
	private final String category;
	private final Double rating;

	private final LocalDateTime createdAt;
	private final LocalDateTime lastModifiedAt;

}
