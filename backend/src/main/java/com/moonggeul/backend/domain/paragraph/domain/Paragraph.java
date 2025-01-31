package com.moonggeul.backend.domain.paragraph.domain;


import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.NoArgsConstructor;

@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Paragraph extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "paragraph_id")
    private Long id;

    private String content;

    private Boolean isAdapted;

    @Builder
    public Paragraph(String content, Boolean isAdapted) {
        this.content = content;
        this.isAdapted = isAdapted;
    }
}
