package com.moonggeul.backend.domain.novel.domain.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.moonggeul.backend.domain.novel.domain.Novel;
import org.springframework.data.repository.query.Param;

public interface NovelRepository extends JpaRepository<Novel, Long> {
	Page<Novel> findByIsEndTrueOrderByLastModifiedAtDesc(Pageable pageable);

	@Query("SELECT n FROM Novel n ORDER BY n.createdAt DESC LIMIT 1")
	Optional<Novel> findLatestNovel();

	@Query("SELECT n FROM Novel n " +
			"WHERE n.isEnd = true " +
			"ORDER BY SIZE(n.novelLikes) DESC, n.lastModifiedAt DESC")
	Page<Novel> findAllSortedByLikes(Pageable pageable);

	@Query("SELECT n FROM Novel n WHERE n.id IN :novelIds ORDER BY n.createdAt DESC")
	Page<Novel> findNovelsByIds(@Param("novelIds") List<Long> novelIds, Pageable pageable);

	@Query("SELECT n FROM Novel n WHERE n.category = :category ORDER BY n.createdAt DESC")
	Page<Novel> findByCategory(@Param("category") String category, Pageable pageable);

	@Query("SELECT n FROM Novel n WHERE n.category LIKE %:word% OR n.title LIKE %:word% ORDER BY n.createdAt DESC")
	Page<Novel> findByWord(@Param("word") String word, Pageable pageable);


	List<Novel> findByTitleIsNullAndIsEndTrue();

	List<Novel> findByImgUrlIsNullAndIsEndTrue();
}
