package com.moonggeul.backend.domain.shortessay.domain.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.shortessay.domain.ShortEssay;

public interface ShortEssayRepository extends JpaRepository<ShortEssay, Long> {
}
