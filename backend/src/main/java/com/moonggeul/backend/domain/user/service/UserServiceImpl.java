package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.exception.DuplicatedNickname;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.global.exception.UserNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

	@Transactional(readOnly = true)
	public UserDetailResponse getUserInfo(Long id) {
		User user = userRepository.findById(id).orElseThrow(() -> UserNotFoundException.EXCEPTION);
		return new UserDetailResponse(user.getUserInfo());
	}

	@Override
	public UserDetailResponse updateUserInfo(UpdateUserRequest updateUserRequest, User user) {
		User updateUser = userRepository.findById(user.getId())
			.orElseThrow(() -> UserNotFoundException.EXCEPTION);

		if (!updateUser.getNickname().equals(updateUserRequest.getNickname())) {
			validateDuplicatedNickname(updateUserRequest.getNickname());
		}
		updateUser.update(updateUserRequest.getNickname(), updateUserRequest.getProfileImgUrl(), updateUserRequest.getBiography());
		return new UserDetailResponse(updateUser.getUserInfo());
	}

	private void validateDuplicatedNickname(String nickname) {
		userRepository.findByNickname(nickname)
			.ifPresent(user -> { throw DuplicatedNickname.EXCEPTION; });
	}
}
