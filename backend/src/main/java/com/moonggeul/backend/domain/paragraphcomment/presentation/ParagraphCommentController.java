package com.moonggeul.backend.domain.paragraphcomment.presentation;

import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayCommentRequest;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.response.ChatResponse;
import com.moonggeul.backend.domain.paragraphcomment.service.ChatRedisCacheService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/paragraphs/comments")
public class ParagraphCommentController {

    private final ChatRedisCacheService cacheService;

    @GetMapping("/{paragraphId}")
    public ChatResponse getChatting(@PathVariable Long paragraphId){
        return cacheService.getChatsFromRedis(paragraphId);
    }
    @PostMapping("/{paragraphId}")
    public void createParagraphComment(
            @PathVariable Long paragraphId,
            @RequestBody CreateEssayCommentRequest createEssayCommentRequest) {
         cacheService.createParagraphComment(paragraphId,createEssayCommentRequest);
    }

    @DeleteMapping("/{commentId}")
    public void deleteEssayComment(@PathVariable("commentId") Long commentId) {
        cacheService.deleteParagraphComment(commentId);
    }


}