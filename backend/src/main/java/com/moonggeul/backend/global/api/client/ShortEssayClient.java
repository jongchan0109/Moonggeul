package com.moonggeul.backend.global.api.client;

import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "shortEssayClient", url = "${ai.image.server}")
public interface ShortEssayClient {

	@PostMapping("/generate")
	Map<String, Object> createCover(@RequestBody Map<String, Object> workflow);

}