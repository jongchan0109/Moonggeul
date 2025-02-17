package com.moonggeul.backend.domain.paragraphcomment.domain;

import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.user.domain.User;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Getter
@Entity
@Table(name = "paragraph_comments")
public class ParagraphComment implements Serializable {

    private static final long serialVersionUID = 5090380600159441769L;

    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    @Column(name = "paragraph_comment_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "paragraph_id")
    private Paragraph paragraph;

    private String message;

    private String createdAt;

    @Builder
    public ParagraphComment(Long id, User user, Paragraph paragraph, String message, String createdAt) {
        this.id = id;
        this.user = user;
        this.paragraph = paragraph;
        this.message = message;
        this.createdAt = createdAt;
    }


}