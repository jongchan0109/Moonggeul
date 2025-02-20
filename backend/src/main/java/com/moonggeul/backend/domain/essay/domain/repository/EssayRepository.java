package com.moonggeul.backend.domain.essay.domain.repository;

import com.moonggeul.backend.domain.essay.domain.Essay;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface EssayRepository extends JpaRepository<Essay,Long> {

    Page<Essay> findByIsDraftFalseOrderByLastModifiedAtDesc(Pageable pageable);

    @Query("select e from Essay e" +
            " where e.user.id = :userId and e.isDraft = true")
    Optional<Essay> findDraftByUser(@Param("userId") Long userId);

    @Query("SELECT e FROM Essay e " +
            "WHERE e.isDraft = false " +
            "ORDER BY SIZE(e.essayLikes) DESC, e.lastModifiedAt DESC")
    Page<Essay> findAllSortedByLikes(Pageable pageable);

    @Query("select e from Essay e" +
            " where e.user.id = :userId and e.isDraft = false order by e.lastModifiedAt desc")
    Page<Essay> findAllUserEssay(@Param("userId") Long userId, Pageable pageable);

    @Query("SELECT e FROM Essay e " +
           "WHERE LOWER(e.title) LIKE LOWER(CONCAT('%', :word, '%')) " +
           "AND e.isDraft = false")
    Page<Essay> searchEssays(@Param("word") String word, Pageable pageable);

}
