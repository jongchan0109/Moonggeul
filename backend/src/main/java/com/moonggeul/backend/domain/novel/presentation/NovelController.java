package com.moonggeul.backend.domain.novel.presentation;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import com.moonggeul.backend.domain.novel.service.NovelService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/novels")
public class NovelController {

	private final NovelService novelService;
	private final UserUtils userUtils;

	@GetMapping("/current")
	public NovelDetailResponse getCurrentNovel() {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.getCurrentNovel(user);
	}

	@GetMapping("/{novelId}")
	public NovelDetailResponse getNovel(@PathVariable Long novelId) {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.getNovel(novelId, user);
	}

}
