package com.moonggeul.backend.domain.paragraph.service;

import java.util.List;

import com.moonggeul.backend.domain.paragraph.presentation.dto.request.ParagraphWriteRequest;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface ParagraphService {

    ParagraphDetailResponse startParagraph(Long novelId, User user);

    ParagraphDetailResponse writeParagraph(Long paragraphId, ParagraphWriteRequest paragraphWriteRequest, User user);

    void like(Long paragraphId, User user);

    void unlike(Long paragraphId, User user);

    List<ParagraphDetailResponse> getNovelParagraphs(Long novelId, User user);
}
