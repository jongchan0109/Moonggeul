package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface NovelService {
	NovelDetailResponse getCurrentNovel(User user);

    NovelDetailResponse getNovel(Long novelId, User user);
}
