package com.moonggeul.backend.domain.shortessay.domain.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssayLike;

public interface ShortEssayLikeRepository extends JpaRepository<ShortEssayLike, Long> {
	Optional<ShortEssayLike> findByUserIdAndShortEssayId(Long userId, Long shortEssayId);

    boolean existsByShortEssayIdAndUserId(Long shortEssayId, Long userId);
}
