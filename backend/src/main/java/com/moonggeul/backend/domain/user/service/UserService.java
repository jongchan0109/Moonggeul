package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserFollowNotification;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserUnfollowDeleteNotification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {
	UserDetailResponse getUserInfo(Long id, User user);

    UserDetailResponse updateUserInfo(UpdateUserRequest updateUserRequest, User user);

	Page<UserSimpleResponse> findAll(String nickname, Pageable pageable, User user);

	UserFollowNotification follow(Long userId, User user);

	UserUnfollowDeleteNotification unfollow(Long userId, User user);

	Page<UserSimpleResponse> getFollowings(String nickname, Pageable pageable, Long userId);

	Page<UserSimpleResponse> getFollowers(String nickname, Pageable pageable, Long userId);
}
