package com.moonggeul.backend.domain.essay.domain.vo;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Builder;
import lombok.Getter;
@Getter
@Builder
public class EssayCommentInfoVo {

    private final Long essayCommentId;
    private final String content;
    private final UserInfoVo hostInfoVO;
}
