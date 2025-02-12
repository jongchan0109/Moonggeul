package com.moonggeul.backend.domain.user.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class HostInfo {

	private Long userId;
	private String userNickname;
	private String profileImgUrl;

}
