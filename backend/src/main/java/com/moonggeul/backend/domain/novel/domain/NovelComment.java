package com.moonggeul.backend.domain.novel.domain;

import com.moonggeul.backend.domain.novel.domain.vo.NovelCommentInfoVo;
import com.moonggeul.backend.domain.novel.exception.NotNovelCommentHostException;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Table(name = "novel_comments")
public class NovelComment extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "novel_comment_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "novel_id")
    private Novel novel;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String content;

    @Builder
    public NovelComment(Novel novel, User user, String content) {
        this.novel = novel;
        this.user = user;
        this.content = content;
    }


    public NovelCommentInfoVo getNovelCommentInfoVo() {
        return NovelCommentInfoVo.builder()
                .novelCommentId(id)
                .content(content)
                .hostInfoVO(user.getUserInfo())
                .build();
    }

    public void validUserIsHost(Long id) {
        if (!checkUserIsHost(id)) {
            throw NotNovelCommentHostException.EXCEPTION;
        }
    }

    public boolean checkUserIsHost(Long id) {
        return user.getId().equals(id);
    }

}
