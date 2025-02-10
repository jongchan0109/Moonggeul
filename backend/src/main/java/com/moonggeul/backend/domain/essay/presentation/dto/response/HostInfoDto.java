package com.moonggeul.backend.domain.essay.presentation.dto.response;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Getter;

@Getter
public class HostInfoDto {

    private final Long userId;
    private final String nickname;
    private final String profilePath;

    public HostInfoDto(UserInfoVo userInfoVO) {
        userId = userInfoVO.getUserId();
        nickname = userInfoVO.getNickname();
        profilePath = userInfoVO.getProfileImgUrl();
    }
}
