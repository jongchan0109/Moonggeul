package com.moonggeul.backend.domain.user.presentation;

import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.service.UserService;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/users")
public class UserController {

	private final UserUtils userUtils;
	private final UserService userService;

	@GetMapping("/my")
	public UserDetailResponse getMyInfo() {
		User user = userUtils.getUserFromSecurityContext();
		return userService.getUserInfo(user.getId());
	}

	@GetMapping("/{userId}")
	public UserDetailResponse getUser(@PathVariable("userId") Long userId) {
		return userService.getUserInfo(userId);
	}

	@PatchMapping
	public UserDetailResponse updateUserInfo(@RequestBody UpdateUserRequest updateUserRequest) {
		User user = userUtils.getUserFromSecurityContext();
		return userService.updateUserInfo(updateUserRequest, user);
	}


}
