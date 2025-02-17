package com.moonggeul.backend.domain.user.presentation;

import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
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
		return userService.getUserInfo(user.getId(), user);
	}

	@GetMapping("/{userId}")
	public UserDetailResponse getUser(@PathVariable("userId") Long userId) {
		User user = userUtils.getUserFromSecurityContext();
		return userService.getUserInfo(userId, user);
	}

	@PatchMapping
	public UserDetailResponse updateUserInfo(@RequestBody UpdateUserRequest updateUserRequest) {
		User user = userUtils.getUserFromSecurityContext();
		return userService.updateUserInfo(updateUserRequest, user);
	}

	@GetMapping
	public Page<UserSimpleResponse> getUsers(
		@PageableDefault Pageable pageable,
		@RequestParam(value = "nickname", required = false) String nickname) {
		User user = userUtils.getUserFromSecurityContext();
		return userService.findAll(nickname, pageable, user);
	}

	@PostMapping("/{userId}/follow")
	public void follow(@PathVariable("userId") Long userId) {
		User user = userUtils.getUserFromSecurityContext();
		userService.follow(userId, user);
	}

	@DeleteMapping("/{userId}/follow")
	public void unfollow(@PathVariable("userId") Long userId) {
		User user = userUtils.getUserFromSecurityContext();
		userService.unfollow(userId, user);
	}

	@GetMapping("/{userId}/following")
	public Page<UserSimpleResponse> getFollowing(@PathVariable Long userId, @PageableDefault Pageable pageable,
		@RequestParam(defaultValue = "") String nickname) {
		return userService.getFollowings(nickname, pageable, userId);
	}

	@GetMapping("/{userId}/follower")
	public Page<UserSimpleResponse> getFollowers(@PathVariable Long userId, @PageableDefault Pageable pageable,
		@RequestParam(defaultValue = "") String nickname) {
		return userService.getFollowers(nickname, pageable, userId);
	}

}
