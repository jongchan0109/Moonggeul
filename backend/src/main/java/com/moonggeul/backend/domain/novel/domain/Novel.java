package com.moonggeul.backend.domain.novel.domain;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
public class Novel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "novel_id")
    private Long id;

    private String title;

    @Enumerated(EnumType.STRING)
    private Category category;

    private String imageUrl;

    @Builder
    public Novel(final String title, final Category category, final String imageUrl) {
        this.title = title;
        this.category = category;
        this.imageUrl = imageUrl;
    }

}
