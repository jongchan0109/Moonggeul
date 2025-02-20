package com.moonggeul.backend.domain.shortessay.domain;

import java.util.ArrayList;
import java.util.List;

import com.moonggeul.backend.domain.shortessay.domain.vo.ShortEssayInfoVo;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "short_essays")
public class ShortEssay extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "short_essay_id")
    private Long id;

    private String content;

    private String imgUrl;

    @ElementCollection
    @CollectionTable(name = "short_essay_keywords", joinColumns = @JoinColumn(name = "short_essay_id"))
    @Column(name = "keyword")
    private final List<String> keywords = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "current_shory_essay_keywords", joinColumns = @JoinColumn(name = "short_essay_id"))
    @Column(name = "current_keyword")
    private final List<String> currentKeywords = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "shortEssay", cascade = CascadeType.ALL)
    private final List<ShortEssayComment> comments = new ArrayList<>();

    @OneToMany(mappedBy = "shortEssay", cascade = CascadeType.ALL)
    private final List<ShortEssayLike> likes = new ArrayList<>();

    @Builder
    public ShortEssay(String content, String imgUrl, User user, List<String> keywords, List<String> currentKeywords) {
        this.content = content;
        this.imgUrl = imgUrl;
        this.user = user;
        this.keywords.addAll(keywords);
        this.currentKeywords.addAll(currentKeywords);
    }

    public ShortEssayInfoVo getShortEssayInfo() {
        return ShortEssayInfoVo.builder()
            .shortEssayId(id)
            .content(content)
            .imgUrl(imgUrl)
            .userId(user.getId())
            .userNickname(user.getNickname())
            .userProfileImgUrl(user.getProfileImgUrl())
            .commentCount(comments.size())
            .likeCount(likes.size())
            .createdAt(getCreatedAt())
            .lastModifiedAt(getLastModifiedAt())
            .keywords(new ArrayList<>(keywords))
            .currentKeywords(new ArrayList<>(currentKeywords))
            .build();
    }

    public void writeComment(ShortEssayComment shortEssayComment) {
        this.comments.add(shortEssayComment);
    }

    public void deleteComment(ShortEssayComment shortEssayComment) {
        this.comments.remove(shortEssayComment);
    }

    public void like(ShortEssayLike shortEssayLike) {
        this.likes.add(shortEssayLike);
    }

    public void deleteLike(ShortEssayLike shortEssayLike) {
        this.likes.remove(shortEssayLike);
    }

}
