package com.moonggeul.backend.domain.essay.domain.vo;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class EssayInfoVo {

    private final Long essayId;

    private final String title;

    private final String content;

    private final LocalDateTime createAt;

    private final LocalDateTime lastModifyAt;

    private final UserInfoVo hostInfoVO;

    private final Boolean isDraft;

    private final String sentence;
}
