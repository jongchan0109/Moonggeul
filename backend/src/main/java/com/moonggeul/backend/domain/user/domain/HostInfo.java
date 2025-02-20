package com.moonggeul.backend.domain.user.domain;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class HostInfo {

	private Long userId;
	private String userNickname;
	private String profileImgUrl;

	public HostInfo(UserInfoVo userInfoVO) {
		userId = userInfoVO.getUserId();
		userNickname = userInfoVO.getNickname();
		profileImgUrl = userInfoVO.getProfileImgUrl();
	}

}
