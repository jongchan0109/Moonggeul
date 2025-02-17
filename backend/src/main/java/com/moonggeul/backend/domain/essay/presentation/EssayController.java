package com.moonggeul.backend.domain.essay.presentation;

import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayCommentRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.request.UpdateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayCommentInfoDto;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayResponse;
import com.moonggeul.backend.domain.essay.service.EssayService;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.user.domain.User;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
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

    @PatchMapping("/{id}")
    public EssayResponse updateEssay(
            @PathVariable("id") Long essayId,
            @RequestBody UpdateEssayRequest updateEssayRequest) {

        return essayService.updateEssay(essayId, updateEssayRequest);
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

    @GetMapping
    public Slice<EssayResponse> getEssays(
            @RequestParam(value = "page", defaultValue = "0") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size,
            @RequestParam(value = "sort", defaultValue = "latest") String sort) {

        PageRequest pageRequest = PageRequest.of(page, size);
        return essayService.findAllEssay(pageRequest, sort);
    }

    @GetMapping("/users/{userId}")
    public Slice<EssayResponse> getUserEssays(
            @PathVariable Long userId,
            @RequestParam(value = "page", defaultValue = "0") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size) {

        PageRequest pageRequest = PageRequest.of(page,size, Sort.Direction.DESC,"lastModifiedAt");
        return essayService.findAllUsersEssay(userId, pageRequest);
    }

    @GetMapping("/users/my")
    public Slice<EssayResponse> getMyEssays(
            @RequestParam(value = "page", defaultValue = "0") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size) {

        PageRequest pageRequest = PageRequest.of(page,size, Sort.Direction.DESC,"lastModifiedAt");
        return essayService.findAllMyEssay(pageRequest);
    }

    @GetMapping("/search")
    public Slice<EssayResponse> searchEssay(
            @RequestParam(value = "page", defaultValue = "0") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size,
            @RequestParam(value = "word") String word) {

        PageRequest pageRequest = PageRequest.of(page, size);

        return essayService.search(word,pageRequest);
    }

    @PostMapping("/{id}/like")
    public void likeEssay(@PathVariable("id") Long essayId) {
        essayService.likeEssay(essayId);
    }

    @DeleteMapping("/{id}/like")
    public void unlikeEssay(@PathVariable("id") Long essayId) {
         essayService.unlikeEssay(essayId);
    }

    @PostMapping("/comment/{essayId}")
    public void createEssayComment(
            @PathVariable("essayId") Long essayId,
            @RequestBody CreateEssayCommentRequest createEssayCommentRequest) {

        essayService.createEssayComment(essayId, createEssayCommentRequest);
    }

    @DeleteMapping("/comment/{commentId}")
    public void deleteEssayComment(@PathVariable("commentId") Long commentId) {
        essayService.deleteEssayComment(commentId);
    }

    @GetMapping("/comment/{essayId}")
    public Slice<EssayCommentInfoDto> getEssayComment(
            @PathVariable(name = "essayId") Long essayId,
            @RequestParam(value = "page", defaultValue = "0") Integer page,
            @RequestParam(value = "size", defaultValue = "10") Integer size) {

        PageRequest pageRequest = PageRequest.of(page,size, Sort.Direction.DESC,"createdAt");
        return essayService.findAllEssayComment(essayId,pageRequest);
    }

}
