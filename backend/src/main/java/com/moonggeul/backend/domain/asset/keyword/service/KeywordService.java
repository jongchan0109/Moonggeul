package com.moonggeul.backend.domain.asset.keyword.service;

import java.util.List;

import com.moonggeul.backend.domain.asset.keyword.presentation.dto.response.KeywordResponse;

public interface KeywordService {
	List<KeywordResponse> getCurrentWords();
}
