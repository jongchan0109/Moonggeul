package com.moonggeul.backend.domain.novel.domain.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.moonggeul.backend.domain.novel.domain.Novel;

public interface NovelRepository extends JpaRepository<Novel, Long> {
}
