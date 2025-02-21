package com.moonggeul.backend.domain.shortessay.presentation;

import com.moonggeul.backend.domain.shortessay.presentation.request.CheckShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.CreateShortEssayCoverRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCheckResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCommentResponse;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayCommentRequest;
import com.moonggeul.backend.domain.shortessay.presentation.request.WriteShortEssayRequest;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayCoverResponse;
import com.moonggeul.backend.domain.shortessay.presentation.response.ShortEssayDetailResponse;
import com.moonggeul.backend.domain.shortessay.service.ShortEssayService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/short-essays")
public class ShortEssayController {

    private final ShortEssayService shortEssayService;
    private final UserUtils userUtils;

    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping
    public ShortEssayDetailResponse write(
        @RequestBody WriteShortEssayRequest writeShortEssayRequest) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.write(writeShortEssayRequest, user);
    }

    @GetMapping("/{shortEssayId}")
    public ShortEssayDetailResponse read(@PathVariable Long shortEssayId) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getShortEssay(shortEssayId, user);
    }

    @DeleteMapping("/{shortEssayId}")
    public void delete(@PathVariable Long shortEssayId) {
        User user = userUtils.getUserFromSecurityContext();
        shortEssayService.delete(shortEssayId, user);
    }

    @GetMapping
    public Page<ShortEssayDetailResponse> getShortEssays(
        @RequestParam(required = false, defaultValue = "latest") String sortRule,
        @RequestParam(required = false, defaultValue = "") String word,
        @PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getShortEssays(sortRule, word, pageable, user);
    }

    @GetMapping("/keyword")
    public Page<ShortEssayDetailResponse> getShortEssaysKeyword(
        @RequestParam(required = false, defaultValue = "latest") String sortRule,
        @RequestParam(required = false, defaultValue = "") String keyword,
        @PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getShortEssaysKeyword(sortRule, keyword, pageable, user);
    }


    @PostMapping("/{shortEssayId}/comments")
    public ResponseEntity<Void> commentShortEssay(
        @PathVariable Long shortEssayId,
        @RequestBody WriteShortEssayCommentRequest commentRequest) {

        User user = userUtils.getUserFromSecurityContext();
        shortEssayService.comment(shortEssayId, commentRequest, user);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping("/{shortEssayId}/comments/{shortEssayCommentId}")
    public void deleteShortEssayComment(@PathVariable(name = "shortEssayId") Long shortEssayId,
        @PathVariable(name = "shortEssayCommentId") Long shortEssayCommentId) {

        User user = userUtils.getUserFromSecurityContext();
        shortEssayService.deleteComment(shortEssayId, shortEssayCommentId, user);
    }

    @PostMapping("/{shortEssayId}/like")
    public ResponseEntity<Void> likeShortEssay(@PathVariable Long shortEssayId) {
        User user = userUtils.getUserFromSecurityContext();

        shortEssayService.like(shortEssayId, user);

        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping("/{shortEssayId}/like")
    public void unLikeShortEssay(@PathVariable(name = "shortEssayId") Long shortEssayId) {
        User user = userUtils.getUserFromSecurityContext();
        shortEssayService.unlike(shortEssayId, user);
    }

    @GetMapping("/shorts")
    public List<ShortEssayDetailResponse> getShorts(
        @RequestParam(required = false) Long currentId,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "next") String direction
    ) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getShortEssayShorts(currentId, size, direction, user);
    }

    @GetMapping("users/{userId}")
    public Page<ShortEssayDetailResponse> getUserShortEssays(@PathVariable Long userId,
        @PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getUserShortEssays(userId, pageable, user);
    }

    @GetMapping("users/my")
    public Page<ShortEssayDetailResponse> getMyShortEssays(@PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getUserShortEssays(user.getId(), pageable, user);
    }

    @GetMapping("/{shortEssayId}/comments")
    public Slice<ShortEssayCommentResponse> getComments(@PathVariable Long shortEssayId,
        @PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.getComments(shortEssayId, pageable, user);
    }

    @GetMapping("/not-login")
    public List<ShortEssayDetailResponse> getNotLoginShortEssays(@PageableDefault Pageable pageable) {
        return shortEssayService.getShortEssays(pageable);
    }

    @PostMapping("/create-cover")
    public ShortEssayCoverResponse createShortEssayCover(@RequestBody CreateShortEssayCoverRequest createShortEssayCoverRequest) {
        User user = userUtils.getUserFromSecurityContext();
        return shortEssayService.createShortEssayCover(createShortEssayCoverRequest, user);
    }

    @PostMapping("/check")
    public ShortEssayCheckResponse checkValid(@RequestBody CheckShortEssayRequest checkShortEssayRequest) {
        return shortEssayService.checkValid(checkShortEssayRequest);
    }

}
