package com.moonggeul.backend.domain.user.presentation;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.service.UserServiceImpl;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

	private final UserUtils userUtils;
	private final UserServiceImpl userServiceImpl;

	@GetMapping("/my")
	public UserDetailResponse getMyInfo() {
		User user = userUtils.getUserFromSecurityContext();
		return userServiceImpl.getUserInfo(user.getId());
	}

}
