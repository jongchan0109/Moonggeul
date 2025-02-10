package com.moonggeul.backend.domain.essay.service;

import com.moonggeul.backend.domain.essay.domain.repository.EssayRepository;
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

}
