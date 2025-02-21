package com.moonggeul.backend.domain.paragraph.presentation;

import java.util.List;

import com.moonggeul.backend.domain.paragraph.presentation.dto.request.ParagraphWriteRequest;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphDetailResponse;
import com.moonggeul.backend.domain.paragraph.presentation.dto.response.ParagraphIdResponse;
import com.moonggeul.backend.domain.paragraph.service.ParagraphService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/paragraphs")
public class ParagraphController {

    private final ParagraphService paragraphService;
    private final UserUtils userUtils;

    @PostMapping("/start/{novelId}")
    public ParagraphDetailResponse startParagraph(@PathVariable Long novelId) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.startParagraph(novelId, user);
    }

    @PatchMapping("/{paragraphId}")
    public ParagraphDetailResponse writeParagraph(@PathVariable Long paragraphId,
        @RequestBody ParagraphWriteRequest paragraphWriteRequest) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.writeParagraph(paragraphId, paragraphWriteRequest, user);
    }

    @PostMapping("/{paragraphId}/like")
    public void likeParagraph(@PathVariable Long paragraphId) {
        User user = userUtils.getUserFromSecurityContext();
        paragraphService.like(paragraphId, user);
    }

    @DeleteMapping("/{paragraphId}/like")
    public void unlikeParagraph(@PathVariable Long paragraphId) {
        User user = userUtils.getUserFromSecurityContext();
        paragraphService.unlike(paragraphId, user);
    }

    @GetMapping("novels/{novelId}")
    public List<ParagraphDetailResponse> getNovelParagraphs(@PathVariable Long novelId) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.getNovelParagraphs(novelId, user);
    }

    @GetMapping("/writing")
    public Slice<ParagraphIdResponse> getCurrentWritingParagraphs(@PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.getCurrentWritingParagraphs(user, pageable);
    }

    @GetMapping("/users/my")
    public Page<ParagraphDetailResponse> getMyParagraphs(@PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.getParagraphs(user.getId(), pageable, user);
    }

    @GetMapping("/users/{userId}")
    public Page<ParagraphDetailResponse> getParagraphs(@PathVariable Long userId, @PageableDefault Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return paragraphService.getParagraphs(userId, pageable, user);
    }

}
