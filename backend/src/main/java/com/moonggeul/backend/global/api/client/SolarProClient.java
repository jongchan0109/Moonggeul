package com.moonggeul.backend.global.api.client;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

import feign.Headers;

@FeignClient(name = "solarProClient", url = "https://api.upstage.ai/v1/solar")
public interface SolarProClient {

	@PostMapping("/chat/completions")
	@Headers("Authorization: Bearer {apiKey}")
	Map<String, Object> chat(@RequestHeader("Authorization") String apiKey,
		@RequestBody Map<String, Object> request);
}


