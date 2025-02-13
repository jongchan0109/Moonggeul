package com.moonggeul.backend.domain.paragraph.service;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.repository.NovelRepository;
import com.moonggeul.backend.domain.novel.exception.NovelNotFoundException;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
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
}
