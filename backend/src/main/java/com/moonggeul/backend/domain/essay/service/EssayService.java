package com.moonggeul.backend.domain.essay.service;

import com.moonggeul.backend.domain.essay.domain.Essay;
import com.moonggeul.backend.domain.essay.domain.EssayComment;
import com.moonggeul.backend.domain.essay.domain.EssayLike;
import com.moonggeul.backend.domain.essay.domain.repository.EssayCommentRepository;
import com.moonggeul.backend.domain.essay.domain.repository.EssayLikeRepository;
import com.moonggeul.backend.domain.essay.domain.repository.EssayRepository;
import com.moonggeul.backend.domain.essay.exception.*;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayCommentRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.request.UpdateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayCommentInfoDto;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayLikeNotification;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayResponse;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayUnlikeDeleteNotification;
import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.aop.DeleteNotification;
import com.moonggeul.backend.global.aop.Notify;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import com.moonggeul.backend.global.utils.user.UserUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional(readOnly = true)
@Slf4j
@RequiredArgsConstructor
@Service
public class EssayService {

    private final EssayRepository essayRepository;
    private final UserUtils userUtils;
    private final SecurityUtils securityUtils;
    private final EssayLikeRepository essayLikeRepository;
    private final EssayCommentRepository essayCommentRepository;

    @Transactional
    public EssayResponse createEssay(CreateEssayRequest createEssayRequest){

        User user = userUtils.getUserFromSecurityContext();

        return essayRepository.findDraftByUser(user.getId())
                .map(essay -> {
                    essay.updateEssay(createEssayRequest.toUpdateEssayDto());
                    essay.updateIsDraft();
                    return getEssayResponse(essay, user.getId());
                })
                .orElseGet(() -> {
                    Essay newEssay = makeEssay(createEssayRequest, user);
                    essayRepository.save(newEssay);
                    return getEssayResponse(newEssay,user.getId());
                });

    }

    @Transactional
    public void deleteEssay(Long essayId){

        User user = userUtils.getUserFromSecurityContext();

        Essay essay = queryEssay(essayId);

        essay.validUserIsHost(user.getId());

        essayRepository.delete(essay);
    }

    @Transactional
    public EssayResponse updateEssay(Long essayId, UpdateEssayRequest updateEssayRequest) {

        Long currentUserId = securityUtils.getCurrentUserId();

        Essay essay = queryEssay(essayId);

        essay.validUserIsHost(currentUserId);

        essay.updateEssay(updateEssayRequest.toUpdateEssayDto());

        return getEssayResponse(essay,currentUserId);
    }

    @Transactional
    public EssayResponse createEssayDraft(CreateEssayRequest createEssayRequest) {
        User user = userUtils.getUserFromSecurityContext();

        return essayRepository.findDraftByUser(user.getId())
                .map(essay -> {
                    essay.updateEssay(createEssayRequest.toUpdateEssayDto());
                    return getEssayResponse(essay, user.getId());
                })
                .orElseGet(() -> {
                    Essay newEssay = makeEssayDraft(createEssayRequest, user);
                    essayRepository.save(newEssay);
                    return getEssayResponse(newEssay,user.getId());
                });
    }

    public EssayResponse getEssayDraft() {

        Long currentUserId = securityUtils.getCurrentUserId();

        Essay essay = essayRepository.findDraftByUser(currentUserId)
                .orElseThrow(() -> EssayDraftNotFoundException.EXCEPTION);

        return getEssayResponse(essay,currentUserId);
    }

    public EssayResponse getEssayDetail(Long essayId) {

        Long currentUserId = securityUtils.getCurrentUserId();

        Essay essay = queryEssay(essayId);

        essay.validDraft();

        return getEssayResponse(essay,currentUserId);
    }

    public Page<EssayResponse> findAllEssay(PageRequest pageRequest, String sort) {

        // Long currentUserId = securityUtils.getCurrentUserId();

        Page<Essay> sliceReservation;

        if ("likes".equals(sort)) {
            sliceReservation = essayRepository.findAllSortedByLikes(pageRequest);
        } else {
            sliceReservation = essayRepository.findByIsDraftFalseOrderByLastModifiedAtDesc(pageRequest);
        }

        return sliceReservation.map(this::notUSerEssayResponse);
    }

    public Page<EssayResponse> findAllUsersEssay(Long userId, PageRequest pageRequest) {

        Long currentUserId = securityUtils.getCurrentUserId();

        User user = userUtils.getUserById(userId);

        Page<Essay> sliceReservation = essayRepository.findAllUserEssay(user.getId(),pageRequest);

        return sliceReservation.map(
                essay -> getEssayResponse(essay,currentUserId));
    }

    public Page<EssayResponse> findAllMyEssay(PageRequest pageRequest) {

        Long currentUserId = securityUtils.getCurrentUserId();

        Page<Essay> sliceReservation = essayRepository.findAllUserEssay(currentUserId,pageRequest);

        return sliceReservation.map(
                essay -> getEssayResponse(essay,currentUserId));
    }

    public Page<EssayResponse> search(String word, Pageable pageable){

        Long currentUserId = securityUtils.getCurrentUserId();

        Page<Essay> essays = essayRepository.searchEssays(word, pageable);

        return essays.map(essay -> getEssayResponse(essay,currentUserId));
    }

    @Notify
    @Transactional
    public EssayLikeNotification likeEssay(Long essayId) {
        User user = userUtils.getUserFromSecurityContext();

        Essay essay = queryEssay(essayId);

        essay.validDraft();

        if (essayLikeRepository.existsByEssayAndUser(essay, user)) {
            throw EssayLikeAlreadyExistsException.EXCEPTION;
        }

        EssayLike essayLike = makeEssayLike(essay, user);

        essayLikeRepository.save(essayLike);

        User toUser = essay.getUser();

        return new EssayLikeNotification(new HostInfo(toUser.getId(), toUser.getNickname(), toUser.getProfileImgUrl()),
            new HostInfo(user.getId(), user.getNickname(),
                user.getProfileImgUrl()), NotificationType.LIKE, TargetType.ESSAY, essay.getId());

    }

    @DeleteNotification
    @Transactional
    public EssayUnlikeDeleteNotification unlikeEssay(Long essayId) {
        User user = userUtils.getUserFromSecurityContext();
        Essay essay = queryEssay(essayId);

        essay.validDraft();

        if (!essayLikeRepository.existsByEssayAndUser(essay, user)) {
            throw EssayLikeNotFoundException.EXCEPTION;
        }

        essayLikeRepository.deleteByEssayAndUser(essay, user);

        return EssayUnlikeDeleteNotification.builder()
            .sender(new HostInfo(user.getUserInfo()))
            .receiver(new HostInfo(essay.getUser().getUserInfo()))
            .targetId(essayId)
            .build();
    }

    @Transactional
    public void createEssayComment(Long essayId, CreateEssayCommentRequest createEssayCommentRequest) {

        User user = userUtils.getUserFromSecurityContext();

        Essay essay = queryEssay(essayId);

        essay.validDraft();

        EssayComment essayComment = makeEssayComment(user, essay, createEssayCommentRequest.getContent());

        essayCommentRepository.save(essayComment);
    }

    @Transactional
    public void deleteEssayComment(Long commentId) {

        Long currentUserId = securityUtils.getCurrentUserId();

        EssayComment essayComment = queryEssayComment(commentId);

        essayComment.validUserIsHost(currentUserId);

        essayCommentRepository.delete(essayComment);
    }

    @Transactional
    public Slice<EssayCommentInfoDto> findAllEssayComment(Long essayId, PageRequest pageRequest) {

        Long currentUserId = securityUtils.getCurrentUserId();

        Essay essay = queryEssay(essayId);

        Slice<EssayComment> sliceEssayComments = essayCommentRepository.findSliceByEssayIdOrderByCreatedAtDesc(essay.getId(),pageRequest);

        return sliceEssayComments.map(essayComment ->
                new EssayCommentInfoDto(essayComment.getEssayCommentInfoVo(),essayComment.checkUserIsHost(currentUserId)));
    }


    public Essay queryEssay(Long id) {
        return essayRepository
                .findById(id)
                .orElseThrow(()-> EssayNotFoundException.EXCEPTION);
    }

    private EssayComment queryEssayComment(Long id) {
        return essayCommentRepository
                .findById(id)
                .orElseThrow(()-> EssayCommentNotFoundException.EXCEPTION);
    }

    private boolean checkLike(Essay essay, Long currentUserId) {
        User user = userUtils.getUserById(currentUserId);
        return essayLikeRepository.existsByEssayAndUser(essay,user);
    }

    private Essay makeEssay(CreateEssayRequest createEssayRequest,User user){

        return Essay.builder()
                .user(user)
                .sentence(createEssayRequest.getSentence())
                .title(createEssayRequest.getTitle())
                .content(createEssayRequest.getContent())
                .isDraft(false)
                .build();
    }

    private Essay makeEssayDraft(CreateEssayRequest createEssayRequest,User user){

        return Essay.builder()
                .user(user)
                .sentence(createEssayRequest.getSentence())
                .title(createEssayRequest.getTitle())
                .content(createEssayRequest.getContent())
                .isDraft(true)
                .build();
    }

    private EssayLike makeEssayLike(Essay essay, User user){

        return EssayLike.builder()
                .essay(essay)
                .user(user)
                .build();
    }

    private EssayComment makeEssayComment(User user,Essay essay, String content) {

        return EssayComment.builder()
                .essay(essay)
                .user(user)
                .content(content)
                .build();
    }

    private EssayResponse getEssayResponse(Essay essay, Long currentUserId) {
        return new EssayResponse(
                essay.getEssayInfoVo(),
                essay.checkUserIsHost(currentUserId),
                essay.getLikeNum(),
                essay.getCommentNum(),
                checkLike(essay,currentUserId));
    }

    private EssayResponse notUSerEssayResponse(Essay essay) {
        return new EssayResponse(
                essay.getEssayInfoVo(),
                essay.getLikeNum(),
                essay.getCommentNum());
    }

}
