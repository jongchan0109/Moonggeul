package com.moonggeul.backend.domain.paragraph.presentation.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ParagraphWriteRequest {
    private final String content;
}
