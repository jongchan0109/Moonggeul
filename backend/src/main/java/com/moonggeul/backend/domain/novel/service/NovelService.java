package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface NovelService {
	void createNovel();

	NovelDetailResponse getCurrentNovel(User user);
}
