package com.moonggeul.backend.domain.novel.presentation.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CreateNovelCommentRequest {

    private String content;
}
