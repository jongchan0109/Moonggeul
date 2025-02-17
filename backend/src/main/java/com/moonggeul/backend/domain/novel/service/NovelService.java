package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.novel.presentation.dto.request.CreateNovelCommentRequest;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelBriefResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelCommentInfoDto;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.TodayKeywordResponse;
import com.moonggeul.backend.domain.user.domain.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

public interface NovelService {
	NovelDetailResponse getCurrentNovel(User user);

    NovelResponse getCurrentNovel();

    NovelDetailResponse getNovel(Long novelId, User user);

    Page<NovelDetailResponse> findAllNovel(PageRequest pageRequest, String sort);

    Page<NovelDetailResponse> findMyAdoptedNovel(PageRequest pageRequest);

    NovelResponse getNovelDetail(Long novelId);

    NovelBriefResponse likeNovel(Long novelId);

    NovelBriefResponse unlikeNovel(Long novelId);

    void createNovelComment(Long novelId, CreateNovelCommentRequest createNovelCommentRequest);

    void deleteNovelComment(Long commentId);

    Slice<NovelCommentInfoDto> findAllNovelComment(PageRequest pageRequest);

    TodayKeywordResponse getTodayKeyword();

    Page<NovelDetailResponse> findAllByCategory(Pageable pageable, String category, User user);
}
