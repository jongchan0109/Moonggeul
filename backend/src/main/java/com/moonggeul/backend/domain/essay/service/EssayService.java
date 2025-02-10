package com.moonggeul.backend.domain.essay.service;

import com.moonggeul.backend.domain.essay.domain.Essay;
import com.moonggeul.backend.domain.essay.domain.repository.EssayRepository;
import com.moonggeul.backend.domain.essay.presentation.dto.request.CreateEssayRequest;
import com.moonggeul.backend.domain.essay.presentation.dto.response.EssayResponse;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Transactional(readOnly = true)
@Slf4j
@RequiredArgsConstructor
@Service
public class EssayService {

    private final EssayRepository essayRepository;
    private final UserUtils userUtils;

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

    private EssayResponse getEssayResponse(Essay essay, Long currentUserId) {
        return new EssayResponse(
                essay.getEssayInfoVo(),
                essay.checkUserIsHost(currentUserId),
                essay.getLikeNum(),
                essay.getCommentNum(),
                false);
    }

}
