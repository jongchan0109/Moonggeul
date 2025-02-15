package com.moonggeul.backend.domain.novel.domain.repository;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.NovelLike;
import com.moonggeul.backend.domain.user.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface NovelLikeRepository extends JpaRepository<NovelLike,Long> {

    boolean existsByNovelAndUser(Novel novel, User user);

    @Modifying
    @Query("DELETE FROM NovelLike nl WHERE nl.novel = :novel AND nl.user = :user")
    void deleteByNovelAndUser(@Param("novel") Novel novel, @Param("user") User user);

}
