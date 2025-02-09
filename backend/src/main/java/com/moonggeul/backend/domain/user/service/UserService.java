package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;

public interface UserService {
	UserDetailResponse getUserInfo(Long id);

    UserDetailResponse updateUserInfo(UpdateUserRequest updateUserRequest, User user);
}
