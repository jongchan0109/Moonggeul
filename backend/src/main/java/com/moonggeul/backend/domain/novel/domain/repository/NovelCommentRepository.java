package com.moonggeul.backend.domain.novel.domain.repository;

import com.moonggeul.backend.domain.novel.domain.NovelComment;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NovelCommentRepository extends JpaRepository<NovelComment, Long> {

    Slice<NovelComment> findSliceByOrderByCreatedAtDesc(Pageable pageable);
}
