package com.moonggeul.backend.domain.shortessay.presentation;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.shortessay.service.ShortEssayService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/short-essays")
public class ShortEssayController {

	private final ShortEssayService shortEssayService;
	private final UserUtils userUtils;

	@PostMapping
	public ShortEssayDetailResponse write(@RequestBody WriteShortEssayRequest writeShortEssayRequest) {
		User user = userUtils.getUserFromSecurityContext();
		return shortEssayService.write(writeShortEssayRequest, user);
	}

	@GetMapping("/{shortEssayId}")
	public ShortEssayDetailResponse read(@PathVariable Long shortEssayId) {
		User user = userUtils.getUserFromSecurityContext();
		return shortEssayService.getShortEssay(shortEssayId, user);
	}


}
