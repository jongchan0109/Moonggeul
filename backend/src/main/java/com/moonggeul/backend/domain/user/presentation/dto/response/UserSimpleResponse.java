package com.moonggeul.backend.domain.user.presentation.dto.response;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UserSimpleResponse {
    private final Long userId;
    private final String nickname;
    private final String profileImgUrl;
    private final String biography;

    public UserSimpleResponse(UserInfoVo userInfo) {
        this.userId = userInfo.getUserId();
        this.nickname = userInfo.getNickname();
        this.profileImgUrl = userInfo.getProfileImgUrl();
        this.biography = userInfo.getBiography();
    }
}