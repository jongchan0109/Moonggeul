package com.moonggeul.backend.domain.paragraph.domain;


import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.paragraph.domain.vo.ParagraphInfoVo;
import com.moonggeul.backend.domain.paragraphcomment.domain.ParagraphComment;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Table(name = "paragraphs")
@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Paragraph extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "paragraph_id")
    private Long id;

    @Lob
    private String content;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne
    @JoinColumn(name = "novel_id")
    private Novel novel;

    private Boolean isFinalized;

    private Boolean isClosed;

    private Boolean isVoteEnd;

    private Boolean isAdopted;

    @OneToMany(mappedBy = "paragraph", cascade = CascadeType.ALL)
    private final List<ParagraphLike> paragraphLikes = new ArrayList<>();

    @OneToMany(mappedBy = "paragraph",cascade = CascadeType.ALL)
    private List<ParagraphComment> paragraphComments = new ArrayList<>();

    @Builder
    public Paragraph(User user, Novel novel) {
        this.content = null;
        this.user = user;
        this.novel = novel;
        this.isClosed  = false;
        this.isFinalized = false;
        this.isAdopted = false;
        this.isVoteEnd = false;
    }

    public ParagraphInfoVo getInfo() {
        return ParagraphInfoVo.builder()
            .paragraphId(id)
            .content(content)
            .userId(user.getId())
            .userNickname(user.getNickname())
            .userProfileImgUrl(user.getProfileImgUrl())
            .isFinalized(isFinalized)
            .isClosed(isClosed)
            .hostInfoVO(user.getUserInfo())
            .isAdopted(isAdopted)
            .likeCount(paragraphLikes.size())
            .createdAt(getCreatedAt())
            .lastModifiedAt(getLastModifiedAt())
            .build();
    }

    public void write(String content) {
        this.content = content;
        this.isFinalized = true; // 연필 작성 완료
    }

    public void addLike(ParagraphLike paragraphLike) {
        this.paragraphLikes.add(paragraphLike);
    }

    public void deleteLike(ParagraphLike paragraphLike) {
        this.paragraphLikes.remove(paragraphLike);
    }

    public void adapt() {
        this.isAdopted = true;
    }

    public void timeAnd() {
        this.isClosed = true;
    }

    public void voteEnd() {
        this.isVoteEnd = true;
    }

    public int getLikeNum() {
        return paragraphLikes.size();
    }
}
