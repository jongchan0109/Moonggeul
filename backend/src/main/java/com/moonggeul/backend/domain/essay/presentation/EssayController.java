package com.moonggeul.backend.domain.essay.presentation;

import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayResponse;
import com.moonggeul.backend.domain.essay.service.EssayService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RequestMapping("/api/v1/essays")
@RequiredArgsConstructor
@RestController
public class EssayController {

    private final EssayService essayService;

    @PostMapping
    public EssayResponse createEssay(@RequestBody CreateEssayRequest essayRequest) {
        return essayService.createEssay(essayRequest);
    }

    @PostMapping("/draft")
    public EssayResponse createDraftEssay(@RequestBody CreateEssayRequest createEssayRequest) {
        return essayService.createEssayDraft(createEssayRequest);
    }

}
