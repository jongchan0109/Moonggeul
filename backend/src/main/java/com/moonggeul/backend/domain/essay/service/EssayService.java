package com.moonggeul.backend.domain.essay.service;

import com.moonggeul.backend.domain.essay.domain.Essay;
import com.moonggeul.backend.domain.essay.domain.repository.EssayRepository;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayRequest;
import com.moonggeul.backend.domain.user.domain.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional(readOnly = true)
@Slf4j
@RequiredArgsConstructor
@Service
public class EssayService {

    private final EssayRepository essayRepository;

    private Essay makeEssay(CreateEssayRequest createEssayRequest,User user){

        return Essay.builder()
                .user(user)
                .sentence(createEssayRequest.getSentence())
                .title(createEssayRequest.getTitle())
                .content(createEssayRequest.getContent())
                .isDraft(false)
                .build();
    }

}
