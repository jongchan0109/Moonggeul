package com.moonggeul.backend.domain.essay.domain;

import com.moonggeul.backend.domain.essay.domain.vo.EssayCommentInfoVo;
import com.moonggeul.backend.domain.essay.exception.NotEssayCommentHostException;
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
@Table(name = "essay_comments")
public class EssayComment extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "essay_comment_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "essay_id")
    private Essay essay;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    private String content;

    @Builder
    public EssayComment(User user, Essay essay, String content) {
        this.essay = essay;
        this.user = user;
        this.content = content;
    }

    public EssayCommentInfoVo getEssayCommentInfoVo() {
        return EssayCommentInfoVo.builder()
                .essayCommentId(id)
                .content(content)
                .hostInfoVO(user.getUserInfo())
                .createdAt(getCreatedAt())
                .lastModifiedAt(getLastModifiedAt())
                .build();
    }

    public void validUserIsHost(Long id) {
        if (!checkUserIsHost(id)) {
            throw NotEssayCommentHostException.EXCEPTION;
        }
    }

    public boolean checkUserIsHost(Long id) {
        return user.getId().equals(id);
    }

}
