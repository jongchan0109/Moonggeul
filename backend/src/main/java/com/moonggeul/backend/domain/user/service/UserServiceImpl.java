package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.exception.DuplicatedNicknameException;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;
import com.moonggeul.backend.global.exception.UserNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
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
        updateUser.update(updateUserRequest.getNickname(), updateUserRequest.getProfileImgUrl(),
            updateUserRequest.getBiography());
        return new UserDetailResponse(updateUser.getUserInfo());
    }

    @Override
    public Slice<UserSimpleResponse> findAll(String nickname, Pageable pageable, User currentUser) {
        Slice<User> all;

        User user = userRepository.findById(currentUser.getId())
            .orElseThrow(() -> UserNotFoundException.EXCEPTION);

        if (nickname == null || nickname.isEmpty()) {
            all = userRepository.findAllByIdNot(user.getId(), pageable);
        } else {
            nickname = nickname.toLowerCase();
            all = userRepository.findAllByNicknameContainingExcludeSelf(nickname, user.getId(),
                pageable);
        }
        return all.map(u -> new UserSimpleResponse(u.getUserInfo()));
    }

    private void validateDuplicatedNickname(String nickname) {
        userRepository.findByNickname(nickname)
            .ifPresent(user -> {
                throw DuplicatedNicknameException.EXCEPTION;
            });
    }
}
