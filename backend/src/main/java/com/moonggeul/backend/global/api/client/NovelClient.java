package com.moonggeul.backend.global.api.client;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "NovelClient", url = "http://ai-server.com")
public interface NovelClient {

	@PostMapping("/ai/create-novel-content")
	Map<String, Object> createNovelContent(@RequestBody Map<String, Object> request);

	@PostMapping("/ai/create-novel-cover")
	Map<String, Object> createNovelCover(@RequestBody Map<String, Object> request);

	@PostMapping("/ai/create-novel-title")
	Map<String, Object> createNovelTitle(@RequestBody Map<String, Object> request);
}
