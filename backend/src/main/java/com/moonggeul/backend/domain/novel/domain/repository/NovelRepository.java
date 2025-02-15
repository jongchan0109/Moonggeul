package com.moonggeul.backend.domain.novel.domain.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.moonggeul.backend.domain.novel.domain.Novel;

public interface NovelRepository extends JpaRepository<Novel, Long> {
	Page<Novel> findByIsEndTrueOrderByLastModifiedAtDesc(Pageable pageable);

	@Query("SELECT n FROM Novel n ORDER BY n.createdAt DESC LIMIT 1")
	Optional<Novel> findLatestNovel();

	@Query("SELECT n FROM Novel n " +
			"WHERE n.isEnd = true " +
			"ORDER BY SIZE(n.novelLikes) DESC, n.lastModifiedAt DESC")
	Page<Novel> findAllSortedByLikes(Pageable pageable);

}
