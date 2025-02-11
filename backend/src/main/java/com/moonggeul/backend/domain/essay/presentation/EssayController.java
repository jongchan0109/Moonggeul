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

    @DeleteMapping("/{id}")
    public void deleteEssay(@PathVariable("id") Long essayId) {
        essayService.deleteEssay(essayId);
    }

    @GetMapping("/draft")
    public EssayResponse getDraftEssay() {
        return essayService.getEssayDraft();
    }

    @PostMapping("/draft")
    public EssayResponse createDraftEssay(@RequestBody CreateEssayRequest createEssayRequest) {
        return essayService.createEssayDraft(createEssayRequest);
    }

    @GetMapping("/{id}")
    public EssayResponse getEssayDetail(@PathVariable("id") Long essayId) {
        return essayService.getEssayDetail(essayId);
    }

}
