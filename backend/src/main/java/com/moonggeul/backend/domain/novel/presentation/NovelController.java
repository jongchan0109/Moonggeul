package com.moonggeul.backend.domain.novel.presentation;

import com.moonggeul.backend.domain.novel.presentation.dto.request.CreateNovelCommentRequest;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelBriefResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelCommentInfoDto;
import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelDetailResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.*;

import com.moonggeul.backend.domain.novel.presentation.dto.response.NovelListResponse;
import com.moonggeul.backend.domain.novel.presentation.dto.response.TodayKeywordResponse;
import com.moonggeul.backend.domain.novel.service.NovelService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/novels")
public class NovelController {

	private final NovelService novelService;
	private final UserUtils userUtils;

//	@GetMapping("/current")
//	public NovelDetailResponse getCurrentNovel() {
//		User user = userUtils.getUserFromSecurityContext();
//		return novelService.getCurrentNovel(user);
//	}

//	@GetMapping("/{novelId}")
//	public NovelDetailResponse getNovel(@PathVariable Long novelId) {
//		User user = userUtils.getUserFromSecurityContext();
//		return novelService.getNovel(novelId, user);
//	}

	@GetMapping("/keywords")
	public TodayKeywordResponse getTodayKeyword() {
		return novelService.getTodayKeyword();
	}

	@GetMapping
	public Page<NovelListResponse> getNovels(
			@RequestParam(value = "page", defaultValue = "0") Integer page,
			@RequestParam(value = "size", defaultValue = "10") Integer size,
			@RequestParam(value = "sort", defaultValue = "latest") String sort) {

		PageRequest pageRequest = PageRequest.of(page, size);
		return novelService.findAllNovel(pageRequest, sort);
	}

	// 여기서부터
	@GetMapping("/{novelId}")
	public NovelDetailResponse getNovelDetail(@PathVariable("novelId") Long novelId) {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.getNovelDetail(novelId, user);
	}

	@GetMapping("/current")
	public NovelDetailResponse getCurrentNovel() {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.getCurrentNovel(user);
	}

	@PostMapping("/{novelId}/like")
	public NovelBriefResponse likeNovel(@PathVariable("novelId") Long novelId) {
		return novelService.likeNovel(novelId);
	}

	@DeleteMapping("/{novelId}/like")
	public NovelBriefResponse unlikeNovel(@PathVariable("novelId") Long novelId) {
		return novelService.unlikeNovel(novelId);
	}

	@PostMapping("comment/{novelId}")
	public void createNovelComment(
			@PathVariable("novelId") Long novelId,
			@RequestBody CreateNovelCommentRequest createEssayCommentRequest) {

		novelService.createNovelComment(novelId, createEssayCommentRequest);
	}

	@GetMapping("/my")
	public Page<NovelListResponse> getAdoptedNovels(
			@RequestParam(value = "page", defaultValue = "0") Integer page,
			@RequestParam(value = "size", defaultValue = "10") Integer size) {

		PageRequest pageRequest = PageRequest.of(page, size);
		return novelService.findMyAdoptedNovel(pageRequest);
	}

	@GetMapping("/users/{userId}")
	public Page<NovelListResponse> getAdoptedNovels(@PathVariable(name = "userId") Long userId,
		@PageableDefault Pageable pageable) {
		return novelService.findByUserId(pageable, userId);
	}


	@DeleteMapping("comment/{commentId}")
	public void deleteNovelComment(@PathVariable("commentId") Long commentId) {
		novelService.deleteNovelComment(commentId);
	}

	@GetMapping("comment/{novelId}")
	public Slice<NovelCommentInfoDto> getNovelComment(
			@RequestParam(value = "page", defaultValue = "0") Integer page,
			@RequestParam(value = "size", defaultValue = "10") Integer size) {

		PageRequest pageRequest = PageRequest.of(page,size, Sort.Direction.DESC,"createdAt");
		return novelService.findAllNovelComment(pageRequest);
	}

	@GetMapping("/category")
	public Page<NovelListResponse> searchNovelCategory(@RequestParam(value = "category", defaultValue = "판타지") String category,
		@PageableDefault Pageable pageable) {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.findAllByCategory(pageable,category, user);
	}

	@GetMapping("/search")
	public Page<NovelListResponse> searchNovel(@RequestParam(value = "word", defaultValue = "판타지") String word,
													   @PageableDefault Pageable pageable) {
		User user = userUtils.getUserFromSecurityContext();
		return novelService.findAllByWord(pageable,word, user);
	}


}
