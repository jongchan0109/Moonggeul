package com.moonggeul.backend.domain.paragraph.domain.repository;

import java.util.List;

import com.moonggeul.backend.domain.paragraph.domain.Paragraph;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

import feign.Param;

public interface ParagraphRepository extends JpaRepository<Paragraph, Long> {

    @Modifying(clearAutomatically = true)
    @Transactional
    @Query("DELETE FROM Paragraph p WHERE p.isFinalized = false")
    void deleteAllByIsFinalizedFalse();

    @Modifying(clearAutomatically = true)
    @Transactional
    @Query("UPDATE Paragraph p SET p.isClosed = true")
    void updateAllParagraphsToClosed();

    @Query("SELECT p FROM Paragraph p " +
        "LEFT JOIN p.paragraphLikes pl " +
        "WHERE p.isVoteEnd = false " +  // 투표가 끝나지 않은 데이터만 필터링
        "GROUP BY p " +
        "ORDER BY COUNT(pl) DESC")
    List<Paragraph> findTopParagraphByLikesNotEnded();

    @Modifying
    @Transactional  // 트랜잭션 적용
    @Query("UPDATE Paragraph p SET p.isVoteEnd = true WHERE p.isVoteEnd = false")
    void endVotingForAll();

    @Query("SELECT p FROM Paragraph p " +
        "WHERE p.novel.id = :novelId AND p.isAdopted = true " +
        "ORDER BY p.createdAt ASC")
    List<Paragraph> findAdoptedParagraphsByNovelOrderByOldest(@Param("novelId") Long novelId);

    Slice<Paragraph> findByIsClosedFalse(Pageable pageable);

    @Query("SELECT p FROM Paragraph p JOIN FETCH p.novel n WHERE p.isAdopted = true AND n.id = :novelId order by p.createdAt asc")
    List<Paragraph> findAdoptedParagraphs(@Param("novelId") Long novelId);

    @Query("SELECT distinct p.novel.id FROM Paragraph p " +
            "WHERE p.isAdopted = true AND p.user.id = :userId")
    Page<Long> findMyAdoptedNovelIds(@Param("userId") Long userId, Pageable pageable);

    Page<Paragraph> findByUserIdAndIsAdoptedFalseAndIsVoteEndTrue(Long userId, Pageable pageable);
}

