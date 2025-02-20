package com.moonggeul.backend.domain.user.service;


import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.*;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.exception.AlreadyFollowingException;
import com.moonggeul.backend.domain.user.exception.CannotFollowSelfException;
import com.moonggeul.backend.domain.user.exception.DuplicatedNicknameException;
import com.moonggeul.backend.domain.user.exception.NotFollowingException;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;
import com.moonggeul.backend.global.exception.UserNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
@ActiveProfiles("test")
class UserServiceImplTest {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    User testUser;
    User testUser2;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
            .nickname("닉네임1")
            .build();
        userRepository.save(testUser);

        testUser2 = User.builder()
            .nickname("닉네임2")
            .build();
        userRepository.save(testUser2);
    }

    @Test
    @DisplayName("사용자 조회 성공")
    void getUserInfo_success() {
        // given 사용자 Id가 있을 때
        Long userId = testUser.getId();

        // when 사용자를 조회하면
        UserDetailResponse userInfo = userService.getUserInfo(userId, testUser);

        // then 사용자가 반환된다.
        assertThat(userInfo.getUserId()).isEqualTo(userId);
    }

    @Test
    @DisplayName("사용자 조회 실패")
    void getUserInfo_fail() {
        // given 존재하지 않는 사용자 Id가 있을 때
        Long userId = 999L;

        // when & then: 사용자를 조회하면 예외가 발생한다.
        assertThrows(UserNotFoundException.class, () -> userService.getUserInfo(userId, testUser));
    }

    @Test
    @DisplayName("사용자 정보 업데이트 성공")
    void updateUserInfo_success() {
        // given 사용자 업데이트 요청이 있을 때
        UpdateUserRequest updateUserRequest = new UpdateUserRequest("닉네임1", "imgUrl", "한줄 소개");

        // when 사용자 업데이트를 하면
        userService.updateUserInfo(updateUserRequest, testUser);

        // then 사용자 정보가 변경된다.
        assertThat(testUser.getNickname()).isEqualTo(updateUserRequest.getNickname());
        assertThat(testUser.getProfileImgUrl()).isEqualTo(updateUserRequest.getProfileImgUrl());
        assertThat(testUser.getBiography()).isEqualTo(updateUserRequest.getBiography());
    }

    @Test
    @DisplayName("사용자 정보 업데이트 실패")
    void updateUserInfo_fail() {
        // given 사용자 업데이트 요청이 있을 때
        UpdateUserRequest updateUserRequest = new UpdateUserRequest("닉네임1", "imgUrl", "한줄 소개");

        // when & then 중복된 별명으로 업데이트를 요청하면 예외가 발생한다.
        assertThrows(
            DuplicatedNicknameException.class,
            () -> userService.updateUserInfo(updateUserRequest, testUser2));
    }

    @Test
    @DisplayName("여러 사용자 조회")
    void userListSearch_success() {
        // given 여러 사용자가 있을 때
        for (int i = 0; i < 10; i++) {
            User tempUser = User.builder()
                .nickname(String.format("tempUser%d", i))
                .build();
            userRepository.save(tempUser);
        }

        // when 여러 사용자를 조회하면
        Slice<UserSimpleResponse> users = userService.findAll(null, PageRequest.of(0, 10), testUser);

        // size 만큼 조회된다.
        assertEquals(10, users.getContent().size());
    }

    @Test
    @DisplayName("여러 사용자 별명 조회")
    void userListSearchNickname_success() {
        // given 별명이 tempUser 로 시작하는 여러 사용자가 있을 때
        for (int i = 0; i < 10; i++) {
            User tempUser = User.builder()
                .nickname(String.format("tempUser%d", i))
                .build();
            userRepository.save(tempUser);
        }

        // when 여러 사용자를 조회하면
        Slice<UserSimpleResponse> users = userService.findAll("tempUser", PageRequest.of(0, 10), testUser);

        // size 만큼 조회된다.
        assertTrue(users.getContent().stream().allMatch(user -> user.getNickname().startsWith("tempUser")));
    }

    @Test
    @DisplayName("사용자 팔로우 성공")
    void userFollow_success() {
        // when testUser가 testUser2 유저를 팔로우 하면
        userService.follow(testUser2.getId(), testUser);

        // then testUser와 testUser2의 팔로잉, 팔로워 수가 증가한다.
        assertThat(testUser.getUserInfo().getFollowingCount()).isEqualTo(1);
        assertThat(testUser2.getUserInfo().getFollowerCount()).isEqualTo(1);

    }

    @Test
    @DisplayName("사용자 팔로우 실패_이미 팔로우")
    void userFollowAlreadyFollow_fail() {
        // given testUser2가 testUser를 파롤우 했을 때
        userService.follow(testUser2.getId(), testUser);

        // when & then testUser2가 testUser를 팔로우하면 예외가 발생한다.
        assertThrows(AlreadyFollowingException.class, () -> userService.follow(testUser2.getId(), testUser));
    }

    @Test
    @DisplayName("사용자 팔로우 실패_자기 자신 팔로우")
    void userFollowSelf_fail() {
        // given when then 자기 자신을 팔로우하면 얘외가 발생한다.
        assertThrows(CannotFollowSelfException.class, () -> userService.follow(testUser.getId(), testUser));
    }

    @Test
    @DisplayName("언팔로우 성공")
    void userUnfollow_success() {
        // given testUser가 testUser2를 팔로우 했을 때
        userService.follow(testUser2.getId(), testUser);

        // when testUser가 testUser2를 언팔로우 하면
        userService.unfollow(testUser2.getId(), testUser);

        // then testUser와 testUser2의 팔로잉 팔로워 수가 감소한다.
        assertThat(testUser.getUserInfo().getFollowingCount()).isEqualTo(0);
        assertThat(testUser2.getUserInfo().getFollowerCount()).isEqualTo(0);
    }

    @Test
    @DisplayName("언팔로우 실패")
    void userUnfollow_fail() {
        // when & then 팔로우한적 없는 사용자를 언팔로우 하면 예외가 발생한다.
        assertThrows(NotFollowingException.class, () -> userService.unfollow(testUser2.getId(), testUser));

    }


}