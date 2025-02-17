package com.moonggeul.backend.domain.paragraphcomment.domain.repository;


import com.moonggeul.backend.domain.paragraphcomment.domain.ParagraphComment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParagraphCommentRepository extends JpaRepository<ParagraphComment, Long> {

}
