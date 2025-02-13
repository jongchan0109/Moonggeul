package com.moonggeul.backend.domain.asset.sentence.service;

import com.moonggeul.backend.domain.asset.phrase.domain.Phrase;
import com.moonggeul.backend.domain.asset.phrase.domain.repository.PhraseRepository;
import com.moonggeul.backend.domain.asset.sentence.domain.Sentence;
import com.moonggeul.backend.domain.asset.sentence.domain.repository.SentenceRepository;
import com.moonggeul.backend.domain.asset.sentence.exception.SentenceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@Service
@RequiredArgsConstructor
public class SentenceServiceImpl implements SentenceService {

	private final SentenceRepository sentenceRepository;
	private final PhraseRepository phraseRepository;

	@Override
	//@Scheduled(cron = "59 59 23 * * MON,THU")
	@Scheduled(cron = "0 0 * * * *")
	public void createRandomWords() {
		Sentence sentence = sentenceRepository.findRandomSentence()
				.orElseThrow(() -> SentenceNotFoundException.EXCEPTION);

		Phrase phrase = new Phrase(sentence.getSentence());
		phraseRepository.save(phrase);
	}

}