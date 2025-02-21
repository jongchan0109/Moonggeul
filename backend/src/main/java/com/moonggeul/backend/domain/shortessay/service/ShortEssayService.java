package com.moonggeul.backend.domain.shortessay.service;

import com.moonggeul.backend.domain.shortessay.presentation.request.CheckShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.CreateShortEssayCoverRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCheckResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCommentResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCoverResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayLikeDeleteNotification;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayLikeNotification;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

import com.moonggeul.backend.domain.shortessay.domain.vo.ShortEssayCommentInfoVo;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayCommentRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

public interface ShortEssayService {

	ShortEssayDetailResponse write(WriteShortEssayRequest writeShortEssayRequest, User user);

	ShortEssayDetailResponse getShortEssay(Long shortEssayId, User user);

	void delete(Long shortEssayId, User user);

	Page<ShortEssayDetailResponse> getShortEssays(String sortRule, String word, Pageable pageable, User user);

	ShortEssayCommentInfoVo comment(Long shortEssayId, WriteShortEssayCommentRequest commentRequest, User user);

	void deleteComment(Long shortEssayId, Long shortEssayCommentId, User user);

	ShortEssayLikeNotification like(Long shortEssayId, User user);

    ShortEssayLikeDeleteNotification unlike(Long shortEssayId, User user);

	List<ShortEssayDetailResponse> getShortEssayShorts(Long currentShortEssayId, int size, String direction, User user);

	Page<ShortEssayDetailResponse> getUserShortEssays(Long userId, Pageable pageable, User currentUser);

	Slice<ShortEssayCommentResponse> getComments(Long shortEssayId, Pageable pageable, User user);

	Page<ShortEssayDetailResponse> getShortEssaysKeyword(String sortRule, String keyword, Pageable pageable, User user);

	List<ShortEssayDetailResponse> getShortEssays(Pageable pageable);

	ShortEssayCoverResponse createShortEssayCover(CreateShortEssayCoverRequest createShortEssayCoverRequest, User user);

	ShortEssayCheckResponse checkValid(CheckShortEssayRequest checkShortEssayRequest);
}
