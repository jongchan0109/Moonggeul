package com.moonggeul.backend.domain.novel.domain;

import java.util.ArrayList;
import java.util.List;

import com.moonggeul.backend.domain.novel.domain.vo.NovelInfoVo;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.global.database.BaseEntity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Entity
@Table(name = "novels")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Novel extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "novel_id")
    private Long id;

    private String title;

    @Lob
    private String content;

    @OneToMany(fetch = FetchType.LAZY)
    private final List<Paragraph> paragraphs = new ArrayList<>();

    private String category;

    private Boolean isEnd;

    @Builder
    public Novel(String title, String content, String category) {
        this.title = title;
        this.content = content;
        this.category = category;
        this.isEnd = false;
    }

    public NovelInfoVo getNovelInfo() {
        return NovelInfoVo.builder()
            .novelId(id)
            .content(content)
            .isEnd(isEnd)
            .category(category)
            .title(title)
            .build();
    }

    public void endTime() {
        this.isEnd = true;
    }
}
