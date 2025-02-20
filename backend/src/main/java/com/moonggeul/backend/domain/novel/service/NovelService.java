package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.novel.presentation.dto.request.CreateNovelCommentRequest;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelBriefResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelCommentInfoDto;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelListResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.TodayKeywordResponse;
import com.moonggeul.backend.domain.user.domain.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;

public interface NovelService {
	NovelDetailResponse getCurrentNovel(User user);

    NovelListResponse getNovel(Long novelId, User user);

    Page<NovelListResponse> findAllNovel(PageRequest pageRequest, String sort);

    Page<NovelListResponse> findMyAdoptedNovel(PageRequest pageRequest);

    NovelDetailResponse getNovelDetail(Long novelId, User user);

    NovelBriefResponse likeNovel(Long novelId);

    NovelBriefResponse unlikeNovel(Long novelId);

    void createNovelComment(Long novelId, CreateNovelCommentRequest createNovelCommentRequest);

    void deleteNovelComment(Long commentId);

    Slice<NovelCommentInfoDto> findAllNovelComment(PageRequest pageRequest);

    TodayKeywordResponse getTodayKeyword();

    Page<NovelListResponse> findAllByCategory(Pageable pageable, String category, User user);

    Page<NovelListResponse> findAllByWord(Pageable pageable, String word, User user);

    Page<NovelListResponse> findByUserId(Pageable pageable, Long userId);
}
