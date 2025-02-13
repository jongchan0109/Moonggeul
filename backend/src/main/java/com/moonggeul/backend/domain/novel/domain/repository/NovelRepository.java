package com.moonggeul.backend.domain.novel.domain.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.moonggeul.backend.domain.novel.domain.Novel;

public interface NovelRepository extends JpaRepository<Novel, Long> {

	@Query("SELECT n FROM Novel n ORDER BY n.createdAt ASC LIMIT 1")
	Optional<Novel> findLatestNovel();

}
