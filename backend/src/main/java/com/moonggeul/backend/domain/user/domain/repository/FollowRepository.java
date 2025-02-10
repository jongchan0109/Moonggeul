package com.moonggeul.backend.domain.user.domain.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.user.domain.Follow;

public interface FollowRepository extends JpaRepository<Follow, Long> {
	Optional<Follow> findByFromUserIdAndToUserId(Long fromUserId, Long toUserId);
}
