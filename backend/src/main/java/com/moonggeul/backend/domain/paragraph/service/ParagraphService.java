package com.moonggeul.backend.domain.paragraph.service;

import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphLikeNotification;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphUnlikeDeleteNotification;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

import com.moonggeul.backend.domain.paragraph.presentation.dto.request.ParagraphWriteRequest;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphDetailResponse;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphIdResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface ParagraphService {

    ParagraphDetailResponse startParagraph(Long novelId, User user);

    ParagraphDetailResponse writeParagraph(Long paragraphId, ParagraphWriteRequest paragraphWriteRequest, User user);

    ParagraphLikeNotification like(Long paragraphId, User user);

    ParagraphUnlikeDeleteNotification unlike(Long paragraphId, User user);

    List<ParagraphDetailResponse> getNovelParagraphs(Long novelId, User user);

    Slice<ParagraphIdResponse> getCurrentWritingParagraphs(User user, Pageable pageable);

    Page<ParagraphDetailResponse> getParagraphs(Long userId, Pageable pageable, User currentUser);
}
