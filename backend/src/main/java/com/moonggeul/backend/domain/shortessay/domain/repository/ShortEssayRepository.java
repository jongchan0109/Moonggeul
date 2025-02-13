package com.moonggeul.backend.domain.shortessay.domain.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssay;

import feign.Param;

public interface ShortEssayRepository extends JpaRepository<ShortEssay, Long> {

	@Query("SELECT DISTINCT s FROM ShortEssay s LEFT JOIN s.keywords k WHERE (LOWER(s.content) LIKE LOWER(CONCAT('%', :word, '%')) OR LOWER(k) LIKE LOWER(CONCAT('%', :word, '%'))) ORDER BY s.createdAt DESC")
	Slice<ShortEssay> findByContentContainingOrKeywordsContaining(@Param("word") String word, Pageable pageable);

	Page<ShortEssay> findByIdLessThan(Long currentShortEssayId, Pageable pageable);

	Page<ShortEssay> findByIdGreaterThan(Long currentShortEssayId, Pageable pageable);

	@Query("SELECT s FROM ShortEssay s WHERE s.user.id = :userId ORDER BY s.createdAt DESC")
	Slice<ShortEssay> findAllByUserId(Long userId, Pageable pageable);

	@Query("SELECT DISTINCT s FROM ShortEssay s LEFT JOIN s.keywords k WHERE LOWER(k) LIKE LOWER(CONCAT('%', :keyword, '%')) ORDER BY s.createdAt DESC")
	Slice<ShortEssay> findByKeywordsContaining(@Param("keyword") String keyword, Pageable pageable);

}
