package com.moonggeul.backend.domain.essay.domain;

import com.moonggeul.backend.domain.essay.domain.vo.EssayInfoVo;
import com.moonggeul.backend.domain.essay.exception.EssayNotFoundException;
import com.moonggeul.backend.domain.essay.exception.NotEssayHostException;
import com.moonggeul.backend.domain.essay.service.dto.UpdateEssayDto;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "essays")
public class Essay extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "essay_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "essay",cascade = CascadeType.ALL)
    private List<EssayComment> essayComments = new ArrayList<>();

    @OneToMany(mappedBy = "essay",cascade = CascadeType.ALL)
    private List<EssayLike> essayLikes = new ArrayList<>();

    private String sentence;

    private String title;

    @Lob
    @Column(length = 5000)
    private String content;

    @Column(name = "is_draft")
    private Boolean isDraft;

    @Builder
    public Essay(User user, String title, String content, boolean isDraft, String sentence) {
        this.user = user;
        this.title = title;
        this.content = content;
        this.isDraft = isDraft;
        this.sentence = sentence;
    }

    public EssayInfoVo getEssayInfoVo() {
        return EssayInfoVo.builder()
                .essayId(id)
                .title(title)
                .content(content)
                .createAt(getCreatedAt())
                .lastModifyAt(getLastModifiedAt())
                .hostInfoVO(user.getUserInfo())
                .isDraft(isDraft)
                .sentence(sentence)
                .build();
    }

    public void updateEssay(UpdateEssayDto updateEssayDto) {
        this.title = updateEssayDto.getTitle();
        this.content = updateEssayDto.getContent();
    }

    public void updateIsDraft() {
        this.isDraft = false;
    }

    public void validUserIsHost(Long id) {
        if (!checkUserIsHost(id)) {
            throw NotEssayHostException.EXCEPTION;
        }

    }

    public Boolean checkUserIsHost(Long id) {
        return user.getId().equals(id);
    }

    public int getLikeNum() {
        return essayLikes.size();
    }

    public int getCommentNum() {
        return essayComments.size();
    }

    public void validDraft() {
        if (isDraft) {
            throw EssayNotFoundException.EXCEPTION;
        }
    }
}
