package com.moonggeul.backend.domain.novel.domain.vo;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class NovelCommentInfoVo {

    private final Long novelCommentId;
    private final String content;
    private final UserInfoVo hostInfoVO;
}
