package com.moonggeul.backend.domain.asset.phrase.service;

import com.moonggeul.backend.domain.asset.phrase.domain.Phrase;
import com.moonggeul.backend.domain.asset.phrase.domain.repository.PhraseRepository;
import com.moonggeul.backend.domain.asset.phrase.exception.PhraseNotFoundException;
import com.moonggeul.backend.domain.asset.phrase.presentation.dto.response.PhraseResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class PhraseServiceImpl implements PhraseService {

	private final PhraseRepository phraseRepository;

	@Override
	public PhraseResponse getCurrentSentence() {
		Phrase phrase = phraseRepository.findTop1ByOrderByIdDesc()
				.orElseThrow(() -> PhraseNotFoundException.EXCEPTION);
		return new PhraseResponse(phrase.getPhraseInfo());
	}
}
