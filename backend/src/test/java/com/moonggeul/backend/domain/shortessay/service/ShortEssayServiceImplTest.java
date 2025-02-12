package com.moonggeul.backend.domain.shortessay.service;

import static org.assertj.core.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.moonggeul.backend.domain.asset.keyword.domain.Keyword;
import com.moonggeul.backend.domain.asset.keyword.domain.repository.KeywordRepository;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;

@SpringBootTest
@Transactional
@ActiveProfiles("test")
class ShortEssayServiceImplTest {

	@Autowired
	private KeywordRepository keywordRepository;

	@Autowired
	private ShortEssayService shortEssayService;

	@Autowired
	private UserRepository userRepository;

	User testUser;

	@BeforeEach
	void setUp() {

		testUser = User.builder()
			.nickname("닉네임1")
			.profileImgUrl("프로필 url")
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
		WriteShortEssayRequest writeShortEssayRequest = new WriteShortEssayRequest("단필 테스트", "단필테스트2", keywords);

		// when 단필을 작성하면
		ShortEssayDetailResponse response = shortEssayService.write(writeShortEssayRequest, testUser);

		// then 단필이 작성된다.
		assertThat(response).isNotNull();
		assertThat(response.getHostInfo().getUserNickname()).isEqualTo(testUser.getNickname());
		assertThat(response.getContent()).isEqualTo(writeShortEssayRequest.getContent());
		assertThat(response.getImgUrl()).isEqualTo(writeShortEssayRequest.getImgUrl());

	}

}