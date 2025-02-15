package com.moonggeul.backend.domain.essay.presentation.dto.response;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Getter;

@Getter
public class HostInfoDto {

    private final Long userId;
    private final String userNickname;
    private final String profileImgUrl;

    public HostInfoDto(UserInfoVo userInfoVO) {
        userId = userInfoVO.getUserId();
        userNickname = userInfoVO.getNickname();
        profileImgUrl = userInfoVO.getProfileImgUrl();
    }
}
