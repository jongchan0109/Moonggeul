package com.moonggeul.backend.domain.shortessay.domain.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssayComment;
import org.springframework.data.jpa.repository.Query;

public interface ShortEssayCommentRepository extends JpaRepository<ShortEssayComment, Long> {

    @Query("SELECT c FROM ShortEssayComment c WHERE c.shortEssay.id = :shortEssayId ORDER BY c.createdAt DESC")
    Slice<ShortEssayComment> findAllByShortEssayId(Long shortEssayId, Pageable pageable);
}
