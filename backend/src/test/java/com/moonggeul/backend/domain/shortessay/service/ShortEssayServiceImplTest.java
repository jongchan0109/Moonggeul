package com.moonggeul.backend.domain.shortessay.service;

import static org.assertj.core.api.Assertions.*;
import static org.junit.jupiter.api.Assertions.*;

import com.moonggeul.backend.domain.shortessay.exception.ShortEssayAlreadyLikedException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayNotLikedException;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCommentResponse;
import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
import org.springframework.test.context.ActiveProfiles;

import com.moonggeul.backend.domain.asset.keyword.domain.Keyword;
import com.moonggeul.backend.domain.asset.keyword.domain.repository.KeywordRepository;
import com.moonggeul.backend.domain.shortessay.domain.vo.ShortEssayCommentInfoVo;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayCommentDeletionPermissionException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayDeletionPermissionException;
import com.moonggeul.backend.domain.shortessay.exception.ShortEssayNotFoundException;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayCommentRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import org.springframework.transaction.annotation.Transactional;

@Transactional
@SpringBootTest
@ActiveProfiles("test")
class ShortEssayServiceImplTest {

    @Autowired
    private KeywordRepository keywordRepository;

    @Autowired
    private ShortEssayService shortEssayService;

    @Autowired
    private UserRepository userRepository;


    User testUser;
    User testUser2;

    @BeforeEach
    void setUp() {

        testUser = User.builder()
            .nickname("닉네임1")
            .profileImgUrl("프로필 url")
            .build();
        userRepository.save(testUser);

        testUser2 = User.builder()
            .nickname("닉네임2")
            .profileImgUrl("프로필 url2")
            .build();
        userRepository.save(testUser);

        keywordRepository.save(new Keyword("단어1"));
        keywordRepository.save(new Keyword("단어2"));
        keywordRepository.save(new Keyword("단어3"));
    }

    @Test
    @DisplayName("단필 작성 성공")
    void writeShortEssay() {

        // given 단필 작성 요청이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);

        // when 단필을 작성하면
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // then 단필이 작성된다.
        assertThat(response).isNotNull();
        assertThat(response.getHostInfo().getUserNickname()).isEqualTo(testUser.getNickname());
        assertThat(response.getContent()).isEqualTo(writeShortEssayRequest.getContent());
        assertThat(response.getImgUrl()).isEqualTo(writeShortEssayRequest.getImgUrl());
    }

    @Test
    @DisplayName("단필 조회 성공")
    void getShortEssay_success() {

        // given 단필이 작성되어 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when 단필을 조회하면
        ShortEssayDetailResponse shortEssay = shortEssayService.getShortEssay(
            response.getShortEssayId(), testUser);

        // then
        assertThat(shortEssay).isNotNull();
        assertThat(shortEssay.getContent()).isEqualTo(writeShortEssayRequest.getContent());
        assertThat(shortEssay.getImgUrl()).isEqualTo(writeShortEssayRequest.getImgUrl());
        assertThat(shortEssay.getHostInfo().getUserNickname()).isEqualTo(testUser.getNickname());
        assertThat(shortEssay.getHostInfo().getUserId()).isEqualTo(testUser.getId());
    }

    @Test
    @DisplayName("단필 조회 실패")
    void getShortEssay_fail() {
        // when & then 없는 단필을 조회하면 예외가 발생한다.
        assertThrows(ShortEssayNotFoundException.class,
            () -> shortEssayService.getShortEssay(999L, testUser));
    }

    @Test
    @DisplayName("단필 삭제 성공")
    void deleteShortEssay_success() {

        // given 단필이 작성되어 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        Long shortEssayId = response.getShortEssayId();

        // when 단필을 삭제하면
        shortEssayService.delete(response.getShortEssayId(), testUser);

        // then 단필이 삭제된다.
        assertThrows(ShortEssayNotFoundException.class,
            () -> shortEssayService.getShortEssay(shortEssayId, testUser));
    }

    @Test
    @DisplayName("단필 삭제 실패")
    void deleteShortEssay_fail() {

        // given 단필이 작성되어 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when & then 단필의 주인이 아닌 사람이 삭제하면, 예외가 발생한다.
        assertThrows(ShortEssayDeletionPermissionException.class,
            () -> shortEssayService.delete(response.getShortEssayId(), testUser2));

    }

    @Test
    @DisplayName("단필 최신순 목록 조회")
    void shortEssayList_latest() {
        // given 100개의 단필이 있을 때

        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");

        for (int i = 0; i < 100; i++) {
            WriteShortEssayRequest request = new WriteShortEssayRequest("단필 테스트" + i, "이미지" + i,
                keywords);
            shortEssayService.write(request, testUser);
        }

        // when 페이징을 조회하면
        Slice<ShortEssayDetailResponse> result = shortEssayService.getShortEssays("latest", "단어",
            PageRequest.of(0, 10),
            testUser);

        for (ShortEssayDetailResponse shortEssayDetailResponse : result) {
            System.out.println(shortEssayDetailResponse.getCreatedAt());
        }

        // then 조회된다.
        assertNotNull(result);

        assertEquals(10, result.getContent().size());
        assertTrue(result.getContent().get(0).getCreatedAt()
            .isAfter(result.getContent().get(1).getCreatedAt()));
        assertTrue(result.getContent().get(0).getCreatedAt()
            .isAfter(result.getContent().get(9).getCreatedAt()));
    }

    @Test
    @DisplayName("댓글 작성")
    void writeShortEssayComment() {

        // given 단필이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when 댓글을 작성하면
        WriteShortEssayCommentRequest request = new WriteShortEssayCommentRequest("테스트 댓글");
        shortEssayService.comment(response.getShortEssayId(), request, testUser);

        // then 댓글 수가 증가한다.
        ShortEssayDetailResponse shortEssay = shortEssayService.getShortEssay(
            response.getShortEssayId(), testUser);
        assertThat(shortEssay.getCommentCount()).isEqualTo(1);
    }

    @Test
    @DisplayName("댓글 삭제 성공")
    void deleteShortEssayComment_success() {

        // given 단필과 댓글이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        WriteShortEssayCommentRequest request = new WriteShortEssayCommentRequest("테스트 댓글");
        ShortEssayCommentInfoVo comment = shortEssayService.comment(response.getShortEssayId(),
            request, testUser);

        // when 댓글을 삭제하면
        shortEssayService.deleteComment(response.getShortEssayId(),
            comment.getShortEssayCommentId(), testUser);

        // then 댓글이 삭제된다.
        assertThat(response.getCommentCount()).isEqualTo(0);

    }

    @Test
    @DisplayName("댓글 삭제 실패")
    void deleteShortEssayComment_fail() {

        // given 단필과 댓글이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        WriteShortEssayCommentRequest request = new WriteShortEssayCommentRequest("테스트 댓글");
        ShortEssayCommentInfoVo comment = shortEssayService.comment(response.getShortEssayId(),
            request, testUser);

        // when & then 예외가 발생한다.
        assertThrows(ShortEssayCommentDeletionPermissionException.class,
            () -> shortEssayService.deleteComment(response.getShortEssayId(),
                comment.getShortEssayCommentId(),
                testUser2));
    }

    @Test
    @DisplayName("좋아요 성공")
    void shortEssayLike_success() {

        // given 단필이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when 좋아요를 누르면
        shortEssayService.like(response.getShortEssayId(), testUser);

        // then 좋아요가 증가한다.
        ShortEssayDetailResponse shortEssay = shortEssayService.getShortEssay(
            response.getShortEssayId(), testUser);
        assertThat(shortEssay.getLikeCount()).isEqualTo(1);
    }

    @Test
    @DisplayName("단필 좋아요 실패")
    void shortEssayLike_fail() {
        // given 단필에 좋아요를 눌렀을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);
        shortEssayService.like(response.getShortEssayId(), testUser);

        // when & then 다시 좋아요를 누르면 예외가 발생한다.
        assertThrows(ShortEssayAlreadyLikedException.class,
            () -> shortEssayService.like(response.getShortEssayId(), testUser));
    }

    @Test
    @DisplayName("단필 좋아요 취소 성공")
    void shortEssayUnlike_success() {

        // given 단필에 좋아요를 눌렀을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);
        shortEssayService.like(response.getShortEssayId(), testUser);

        // when 좋아요를 취소하면
        shortEssayService.unlike(response.getShortEssayId(), testUser);

        // then 좋아요가 감소한다.
        ShortEssayDetailResponse shortEssay = shortEssayService.getShortEssay(
            response.getShortEssayId(), testUser);
        assertThat(shortEssay.getLikeCount()).isEqualTo(0);
    }

    @Test
    @DisplayName("단필 좋아요 취소 실패")
    void shortEssayUnlike_fail() {
        // given 단필이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when & then 단필 좋아요 취소를 누르면 예외가 발생한다.
        assertThrows(ShortEssayNotLikedException.class,
            () -> shortEssayService.unlike(response.getShortEssayId(), testUser));
    }

    @Test
    @DisplayName("단필 쇼츠")
    void readShortEssayList() {

        // given 단필들이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        ShortEssayDetailResponse last = null;
        for (int i = 1; i <= 100; i++) {
            last = shortEssayService.write(
                new WriteShortEssayRequest("내용" + i, "imageUrl" + i, keywords),
                testUser);
        }

        // when 단필 목록을 조회하면
        List<ShortEssayDetailResponse> next = shortEssayService.getShortEssayShorts(
            last.getShortEssayId(), 10, "next", testUser);

        // then 성공적으로 조회된다.
        for (int i = 0; i < 10; i++) {
            ShortEssayDetailResponse shortEssayDetailResponse = next.get(i);
            assertThat(shortEssayDetailResponse.getContent()).isEqualTo("내용" + (100 - i - 1));
        }
    }


    @Test
    @DisplayName("단필 쇼츠 반대 방향")
    void readShortEssayList_circular() {

        // given 단필들이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        ShortEssayDetailResponse last = null;
        for (int i = 1; i <= 100; i++) {
            last = shortEssayService.write(
                new WriteShortEssayRequest("내용" + i, "imageUrl" + i, keywords),
                testUser);
        }

        // when 단필 목록을 조회하면
        List<ShortEssayDetailResponse> next = shortEssayService.getShortEssayShorts(
            last.getShortEssayId(), 10, "prev", testUser);

        // then 성공적으로 조회된다.
        for (int i = 0; i < 10; i++) {
            ShortEssayDetailResponse shortEssayDetailResponse = next.get(i);
            assertThat(shortEssayDetailResponse.getContent()).isEqualTo("내용" + (i + 1));
        }
    }

    @Test
    @DisplayName("사용자의 장필 조회")
    void shortEssayList() {

        // given 단필들이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        for (int i = 1; i <= 10; i++) {
            shortEssayService.write(
                new WriteShortEssayRequest("내용" + i, "imageUrl" + i, keywords),
                testUser);
        }

        // when 사용자의 단필 목록을 조회하면
        Slice<ShortEssayDetailResponse> result = shortEssayService.getUserShortEssays(
            testUser.getId(), PageRequest.of(0, 10), testUser);

        // then: 최신순으로 정렬되어 있다.
        List<ShortEssayDetailResponse> essays = result.getContent();

        assertThat(essays)
            .isNotEmpty()
            .isSortedAccordingTo((e1, e2) -> e2.getCreatedAt().compareTo(e1.getCreatedAt()));

    }

    @Test
    @DisplayName("단필 댓글 조회")
    void shortEssayComments() {

        // given
        // given 단필이 있을 때
        List<String> keywords = new ArrayList<>();
        keywords.add("단어1");
        keywords.add("단어2");
        WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트",
            "단필테스트2", keywords);
        ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest,
            testUser);

        // when 댓글을 작성하면
        for (int i = 9; i >= 0; i--) {
            WriteShortEssayCommentRequest request = new WriteShortEssayCommentRequest("테스트 댓글" + i);
            shortEssayService.comment(response.getShortEssayId(), request, testUser);

        }

        // then 댓글이 최신순으로 조회 된다.

        Slice<ShortEssayCommentResponse> comments = shortEssayService.getComments(
            response.getShortEssayId(), PageRequest.of(0, 10), testUser);

        assertThat(comments.getSize()).isEqualTo(10);
        List<ShortEssayCommentResponse> contents = comments.getContent();

        for (int i = 0; i < 10; i++) {
            assertThat(contents.get(i).getContent()).isEqualTo("테스트 댓글" + i);
        }


    }


}