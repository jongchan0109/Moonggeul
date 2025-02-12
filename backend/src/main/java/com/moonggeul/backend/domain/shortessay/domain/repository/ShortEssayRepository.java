package com.moonggeul.backend.domain.shortessay.domain.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssay;

public interface ShortEssayRepository extends JpaRepository<ShortEssay, Long> {
	Slice<ShortEssay> findAllByOrderByCreatedAtDesc(Pageable pageable);
}
