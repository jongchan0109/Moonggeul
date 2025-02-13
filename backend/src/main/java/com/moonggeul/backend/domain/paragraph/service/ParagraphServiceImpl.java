package com.moonggeul.backend.domain.paragraph.service;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.repository.NovelRepository;
import com.moonggeul.backend.domain.novel.exception.NovelNotFoundException;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphIsClosedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphIsFinalizedException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphNotFoundException;
import com.moonggeul.backend.domain.paragraph.exception.ParagraphNotOwnerException;
import com.moonggeul.backend.domain.paragraph.presentation.dto.request.ParagraphWriteRequest;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@Service
@RequiredArgsConstructor
public class ParagraphServiceImpl implements ParagraphService {

    private final ParagraphRepository paragraphRepository;
    private final NovelRepository novelRepository;

    @Override
    public ParagraphDetailResponse startParagraph(Long novelId, User user) {
        Novel novel = novelRepository.findById(novelId)
            .orElseThrow(() -> NovelNotFoundException.EXCEPTION);
        Paragraph paragraph = Paragraph.builder()
            .user(user)
            .novel(novel)
            .build();
        paragraph = paragraphRepository.save(paragraph);
        return new ParagraphDetailResponse(paragraph.getInfo());
    }

    @Override
    public ParagraphDetailResponse writeParagraph(Long paragraphId,
        ParagraphWriteRequest paragraphWriteRequest, User user) {
        Paragraph paragraph = findById(paragraphId);

        if (!paragraph.getUser().getId().equals(user.getId())) {
            throw ParagraphNotOwnerException.EXCEPTION;
        }

        if (paragraph.getIsFinalized()) {
            throw ParagraphIsFinalizedException.EXCEPTION;
        }

        if (paragraph.getIsClosed()) {
            throw ParagraphIsClosedException.EXCEPTION;
        }

        paragraph.write(paragraphWriteRequest.getContent());
        return new ParagraphDetailResponse(paragraph.getInfo());
    }

    private Paragraph findById(Long paragraphId) {
        return paragraphRepository.findById(paragraphId).orElseThrow(() -> ParagraphNotFoundException.EXCEPTION);
    }
}
