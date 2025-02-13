package com.moonggeul.backend.domain.paragraph.domain.repository;

import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

public interface ParagraphRepository extends JpaRepository<Paragraph, Long> {

    @Modifying(clearAutomatically = true)
    @Transactional
    @Query("DELETE FROM Paragraph p WHERE p.isFinalized = false")
    void deleteAllByIsFinalizedFalse();

    @Modifying(clearAutomatically = true)
    @Transactional
    @Query("UPDATE Paragraph p SET p.isClosed = true")
    void updateAllParagraphsToClosed();
}

