package com.moonggeul.backend.domain.paragraph.domain.repository;

import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.ParagraphLike;
import com.moonggeul.backend.domain.user.domain.User;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ParagraphLikeRepository extends JpaRepository<ParagraphLike, Long> {

    boolean existsByParagraphAndUser(Paragraph paragraph, User user);

    Optional<ParagraphLike> findByParagraphAndUser(Paragraph paragraph, User user);
}
