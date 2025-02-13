package com.moonggeul.backend.domain.paragraph.domain.repository;

import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParagraphRepository extends JpaRepository<Paragraph, Long> {

}
