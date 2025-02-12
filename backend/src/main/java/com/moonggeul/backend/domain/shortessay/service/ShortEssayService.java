package com.moonggeul.backend.domain.shortessay.service;

import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface ShortEssayService {

	ShortEssayDetailResponse write(WriteShortEssayRequest writeShortEssayRequest, User user);

	ShortEssayDetailResponse getShortEssay(Long shortEssayId, User user);

	void delete(Long shortEssayId, User user);
}
