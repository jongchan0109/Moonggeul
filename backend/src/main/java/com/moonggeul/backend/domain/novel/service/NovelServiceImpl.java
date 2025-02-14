package com.moonggeul.backend.domain.novel.service;

import com.moonggeul.backend.domain.novel.exception.NovelNotFoundException;
import java.time.DayOfWeek;
import java.time.LocalDate;

import com.moonggeul.backend.global.utils.security.SecurityUtils;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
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
	private final SecurityUtils securityUtils;

	//@Scheduled(cron = "0 0 0,4,8,12,16,20 * * *")
	@Scheduled(cron = "0 0,30 * * * *")
	public void createNovel() {

		Novel beforeNovel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		beforeNovel.endTime();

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
			.rating(0.0)
			.isEnd(false)
			.title("소설이 만들어지면 자동으로 제목이 생성됩니다")
			.build();

		novelRepository.save(novel);
	}


	@Override
	public NovelDetailResponse getCurrentNovel(User user) {
		Novel novel = novelRepository.findLatestNovel().orElseThrow(() -> NovelNotFoundException.EXCEPTION);
		return new NovelDetailResponse(novel.getNovelInfo());
	}

	@Override
	public NovelDetailResponse getNovel(Long novelId, User user) {
		Novel novel = findById(novelId);
		return new NovelDetailResponse(novel.getNovelInfo());
	}

	@Override
	public Slice<NovelDetailResponse> findAllNovel(PageRequest pageRequest, String sort) {

		Slice<Novel> sliceNovel;

		if ("likes".equals(sort)) {
			sliceNovel = novelRepository.findAllSortedByLikes(pageRequest);
		} else {
			sliceNovel = novelRepository.findByIsEndTrueOrderByLastModifiedAtDesc(pageRequest);
		}

		return sliceNovel.map(
				novel -> new NovelDetailResponse(novel.getNovelInfo()));
	}

	private Novel findById(Long novelId) {
		return novelRepository.findById(novelId).orElseThrow(() -> NovelNotFoundException.EXCEPTION);
	}
}
