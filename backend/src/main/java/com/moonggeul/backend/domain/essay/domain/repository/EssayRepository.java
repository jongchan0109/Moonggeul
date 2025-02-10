package com.moonggeul.backend.domain.essay.domain.repository;

import com.moonggeul.backend.domain.essay.domain.Essay;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EssayRepository extends JpaRepository<Essay,Long> {

}
