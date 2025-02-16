package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserFollowNotification;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserUnfollowDeleteNotification;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

public interface UserService {
	UserDetailResponse getUserInfo(Long id, User user);

    UserDetailResponse updateUserInfo(UpdateUserRequest updateUserRequest, User user);

    Slice<UserSimpleResponse> findAll(String nickname, Pageable pageable, User user);

	UserFollowNotification follow(Long userId, User user);

	UserUnfollowDeleteNotification unfollow(Long userId, User user);

	Slice<UserSimpleResponse> getFollowings(String nickname, Pageable pageable, Long userId);

	Slice<UserSimpleResponse> getFollowers(String nickname, Pageable pageable, Long userId);
}
