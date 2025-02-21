package com.moonggeul.backend.domain.asset.keyword.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.moonggeul.backend.domain.asset.keyword.domain.Keyword;
import com.moonggeul.backend.domain.asset.keyword.domain.repository.KeywordRepository;
import com.moonggeul.backend.domain.asset.keyword.presentation.dto.response.KeywordResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class KeywordServiceImpl implements KeywordService {

	private final KeywordRepository keywordRepository;

	@Transactional(readOnly = true)
	@Override
	public List<KeywordResponse> getCurrentWords() {
		List<Keyword> keywords = keywordRepository.findTop3ByOrderByIdDesc();
		return keywords.stream()
			.map((keyword) -> new KeywordResponse(keyword.getKeywordInfo())).collect(Collectors.toList());
	}
}
