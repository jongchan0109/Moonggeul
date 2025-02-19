package com.moonggeul.backend.global.api.client;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "NovelClient", url = "http://ai-server.com")
public interface NovelClient {

	@PostMapping("/thumbnails")
	Map<String, Object> createNovelCover(@RequestBody Map<String, Object> request);

}
