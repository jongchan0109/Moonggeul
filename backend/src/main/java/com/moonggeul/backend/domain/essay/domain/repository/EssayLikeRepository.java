package com.moonggeul.backend.domain.essay.domain.repository;

import com.moonggeul.backend.domain.essay.domain.EssayLike;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EssayLikeRepository extends JpaRepository<EssayLike,Long> {

}
