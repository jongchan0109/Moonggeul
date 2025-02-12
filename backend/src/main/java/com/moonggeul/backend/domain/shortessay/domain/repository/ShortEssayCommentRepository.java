package com.moonggeul.backend.domain.shortessay.domain.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssayComment;

public interface ShortEssayCommentRepository extends JpaRepository<ShortEssayComment, Long> {
}
