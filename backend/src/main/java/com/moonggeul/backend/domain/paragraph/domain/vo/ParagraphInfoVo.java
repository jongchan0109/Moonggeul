package com.moonggeul.backend.domain.paragraph.domain.vo;

import java.time.LocalDateTime;
import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ParagraphInfoVo {

    private final Long paragraphId;
    private final String content;

    private final Long userId;
    private final String userNickname;
    private final String userProfileImgUrl;

    private final Integer likeCount;
    private final Integer commentCount;
    private final UserInfoVo hostInfoVO;

    private Boolean isFinalized;
    private Boolean isClosed;
    private Boolean isAdopted;

    private final LocalDateTime createdAt;
    private final LocalDateTime lastModifiedAt;

}
