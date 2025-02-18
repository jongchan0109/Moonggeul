package com.moonggeul.backend.global.api.client;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "NovelContentClient", url = "http://ai-server.com")
public interface NovelContentClient {

	@PostMapping("/ai/create-novel-content")
	Map<String, Object> createNovelContent(@RequestBody Map<String, Object> request);
}
