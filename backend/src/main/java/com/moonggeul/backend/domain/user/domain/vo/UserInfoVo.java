package com.moonggeul.backend.domain.user.domain.vo;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Getter;

@Getter
public class UserInfoVo {

    private final Long userId;
    private final String nickname;
    private final String oauthProvider;
    private final String oauthId;
    private final String profileImgUrl;
    private final String role;
    private final String biography;

    private final Integer followingCount;
    private final Integer followerCount;

    private final LocalDateTime createdAt;
    private final LocalDateTime lastModifiedAt;

    @Builder
    public UserInfoVo(Long userId, String nickname, String oauthProvider, String oauthId, String profileImgUrl,
        String role,
        String biography, Integer followingCount, Integer followerCount, LocalDateTime createdAt,
        LocalDateTime lastModifiedAt) {
        this.userId = userId;
        this.nickname = nickname;
        this.oauthProvider = oauthProvider;
        this.oauthId = oauthId;
        this.profileImgUrl = profileImgUrl;
        this.role = role;
        this.biography = biography;
        this.followingCount = followingCount;
        this.followerCount = followerCount;
        this.createdAt = createdAt;
        this.lastModifiedAt = lastModifiedAt;
    }
}
