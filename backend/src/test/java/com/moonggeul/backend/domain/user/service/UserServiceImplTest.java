package com.moonggeul.backend.domain.user.service;


import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.*;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.global.exception.UserNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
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

    @BeforeEach
    void setUp() {
        testUser = User.builder()
            .nickname("닉네임1")
            .build();
        userRepository.save(testUser);
    }

    @Test
    @DisplayName("사용자 조회 성공")
    void getUserInfo_success() {
        // given 사용자 Id가 있을 때
        Long userId = testUser.getId();

        // when 사용자를 조회하면
        UserDetailResponse userInfo = userService.getUserInfo(userId);

        // then 사용자가 반환된다.
        assertThat(userInfo.getUserId()).isEqualTo(userId);
    }

    @Test
    @DisplayName("사용자 조회 실패")
    void getUserInfo_fail() {
        // 존재하지 않는 사용자 Id가 있을 때
        Long userId = 999L;

        // when & then: 사용자를 조회하면 예외가 발생한다.
        assertThrows(UserNotFoundException.class, () -> userService.getUserInfo(userId));
    }
}