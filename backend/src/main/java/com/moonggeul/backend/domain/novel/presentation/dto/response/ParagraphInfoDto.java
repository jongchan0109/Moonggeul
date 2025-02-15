package com.moonggeul.backend.domain.novel.presentation.dto.response;

import com.moonggeul.backend.domain.paragraph.domain.vo.ParagraphInfoVo;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import lombok.Getter;

@Getter
public class ParagraphInfoDto {

    private Long paragraphId;
    private String content;
    private HostInfo hostInfo;

    public ParagraphInfoDto(ParagraphInfoVo paragraphInfoVO) {
        paragraphId = paragraphInfoVO.getParagraphId();
        content = paragraphInfoVO.getContent();
        hostInfo = new HostInfo(paragraphInfoVO.getHostInfoVO());
    }
}
