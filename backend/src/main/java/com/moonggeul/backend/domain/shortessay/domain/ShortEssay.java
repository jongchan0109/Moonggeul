package com.moonggeul.backend.domain.shortessay.domain;

import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
public class ShortEssay extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "short_essay_id")
    private Long id;

    private String content;

    private String imageUrl;

    @Builder
    public ShortEssay(String content, String imageUrl) {
        this.content = content;
        this.imageUrl = imageUrl;
    }
}
