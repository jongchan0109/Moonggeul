package com.moonggeul.backend.domain.paragraphcomment.domain.repository;

import com.moonggeul.backend.domain.paragraphcomment.domain.ParagraphComment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ParagraphCommentRepository extends JpaRepository<ParagraphComment, Long> {

    List<ParagraphComment> findByParagraphIdOrderByCreatedAtDesc(Long paragraphId);

}
