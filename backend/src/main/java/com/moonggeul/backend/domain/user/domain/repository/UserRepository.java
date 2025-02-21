package com.moonggeul.backend.domain.user.domain.repository;

import com.moonggeul.backend.domain.user.domain.User;
import feign.Param;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import org.springframework.data.jpa.repository.Query;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByOauthIdAndOauthProvider(String oauthId, String oauthProvider);

    Optional<User> findByNickname(String nickname);

    @Query("SELECT u FROM User u WHERE u.id != :currentUserId")
    Page<User> findAllByIdNot(@Param("currentUserId") Long currentUserId, Pageable pageable);

    @Query("SELECT u FROM User u WHERE (u.nickname LIKE %:nickname% OR :nickname IS NULL) AND u.id != :currentUserId")
    Page<User> findAllByNicknameContainingExcludeSelf(@Param("nickname") String nickname,
        @Param("currentUserId") Long currentUserId, Pageable pageable);
}
