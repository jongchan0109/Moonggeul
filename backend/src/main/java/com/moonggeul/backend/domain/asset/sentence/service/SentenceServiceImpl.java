package com.moonggeul.backend.domain.asset.sentence.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@Service
@RequiredArgsConstructor
public class SentenceServiceImpl implements SentenceService {

	@Override
	public void createRandomWords() {

	}
}
