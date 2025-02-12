package com.moonggeul.backend.domain.asset.word.service;

import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.moonggeul.backend.domain.asset.keyword.domain.Keyword;
import com.moonggeul.backend.domain.asset.keyword.domain.repository.KeywordRepository;
import com.moonggeul.backend.domain.asset.word.domain.Word;
import com.moonggeul.backend.domain.asset.word.domain.repository.WordRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class WordService {
	private final WordRepository wordRepository;
	private final KeywordRepository keywordRepository;

	@Scheduled(cron = "59 59 3,7,11,15,19,23 * * *")
	public void createRandomWords() {
		List<Word> randomWords = wordRepository.findRandomWords(3);
		for (Word randomWord : randomWords) {
			keywordRepository.save(new Keyword(randomWord.getWord()));
		}
	}

}
