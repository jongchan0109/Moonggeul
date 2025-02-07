package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.global.exception.UserNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

	public UserDetailResponse getUserInfo(Long id) {
		User user = userRepository.findById(id).orElseThrow(() -> UserNotFoundException.EXCEPTION);
		return new UserDetailResponse(user.getUserInfo());
	}
}
