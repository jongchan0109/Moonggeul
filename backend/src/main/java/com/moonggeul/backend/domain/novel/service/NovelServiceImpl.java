package com.moonggeul.backend.domain.novel.service;

import java.time.DayOfWeek;
import java.time.LocalDate;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.moonggeul.backend.domain.novel.domain.Novel;
import com.moonggeul.backend.domain.novel.domain.NovelCategory;
import com.moonggeul.backend.domain.novel.domain.repository.NovelRepository;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;

import lombok.RequiredArgsConstructor;

@Transactional
@Service
@RequiredArgsConstructor
public class NovelServiceImpl implements NovelService {

	private final NovelRepository novelRepository;

	@Override
	@Scheduled(cron = "0 0 0,4,8,12,17,20 * * *")
	public void createNovel() {

		DayOfWeek today = LocalDate.now().getDayOfWeek();
		NovelCategory category = switch (today) {
			case MONDAY -> NovelCategory.MON;
			case TUESDAY -> NovelCategory.TUE;
			case WEDNESDAY -> NovelCategory.WED;
			case THURSDAY -> NovelCategory.THU;
			case FRIDAY -> NovelCategory.FRI;
			case SATURDAY -> NovelCategory.SAT;
			case SUNDAY -> NovelCategory.SUN;
		};

		// String content = (String) response.get("content");
		String content = "Temp Content";

		Novel novel = Novel.builder()
			.content(content)
			.category(category.getValue())
			.build();

		novelRepository.save(novel);
	}


	@Override
	public NovelDetailResponse getCurrentNovel(User user) {
		Novel novel = novelRepository.findLatestNovel().orElseThrow();
		return new NovelDetailResponse(novel.getNovelInfo());
	}
}
