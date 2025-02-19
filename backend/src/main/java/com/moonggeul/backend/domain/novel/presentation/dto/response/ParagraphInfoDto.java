package com.moonggeul.backend.domain.novel.presentation.dto.response;

import com.moonggeul.backend.domain.paragraph.domain.vo.ParagraphInfoVo;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class ParagraphInfoDto {

    private Long paragraphId;
    private String content;
    private HostInfo hostInfo;
    private LocalDateTime createAt;
    private LocalDateTime lastModifiedAt;


    public ParagraphInfoDto(ParagraphInfoVo paragraphInfoVO) {
        paragraphId = paragraphInfoVO.getParagraphId();
        content = paragraphInfoVO.getContent();
        hostInfo = new HostInfo(paragraphInfoVO.getHostInfoVO());
        createAt = paragraphInfoVO.getCreatedAt();
        lastModifiedAt = paragraphInfoVO.getLastModifiedAt();
    }
}
