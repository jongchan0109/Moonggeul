package com.moonggeul.backend.domain.user.presentation.dto.response;

import java.time.LocalDateTime;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;

import lombok.Getter;

@Getter
public class UserDetailResponse {

	private final Long userId;
	private final String nickname;
	private final String profileImgUrl;
	private final String role;
	private final String biography;

	private final Integer followingCount;
	private final Integer followerCount;

	private Boolean isOwner;
	private Boolean isFollowed;

	private final LocalDateTime createdAt;
	private final LocalDateTime lastModifiedAt;

	public UserDetailResponse(UserInfoVo userInfo) {
		this.userId = userInfo.getUserId();
		this.nickname = userInfo.getNickname();
		this.profileImgUrl = userInfo.getProfileImgUrl();
		this.role = userInfo.getRole();
		this.biography = userInfo.getBiography();
		this.followingCount = userInfo.getFollowingCount();
		this.followerCount = userInfo.getFollowerCount();
		this.createdAt = userInfo.getCreatedAt();
		this.lastModifiedAt = userInfo.getLastModifiedAt();
	}

	public void checkOwner(boolean isOwner) {
		this.isOwner = isOwner;
	}

	public void checkFollowed(boolean isFollowed) {
		this.isFollowed = isFollowed;
	}
}
