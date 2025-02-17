package com.moonggeul.backend.domain.paragraphcomment.presentation;

import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.response.ChatResponse;
import com.moonggeul.backend.domain.paragraphcomment.service.ChatRedisCacheService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/paragraphs/comments")
public class ParagraphCommentController {

    private final ChatRedisCacheService cacheService;

    @PostMapping("/{paragraphId}")
    public ChatResponse getChatting(@PathVariable Long paragraphId){
        return cacheService.getChatsFromRedis(paragraphId);
    }

}