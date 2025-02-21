package com.moonggeul.backend.domain.novel.presentation.dto.response;

import com.moonggeul.backend.domain.essay.presentation.dto.response.HostInfoDto;
import com.moonggeul.backend.domain.novel.domain.vo.NovelCommentInfoVo;
import lombok.Getter;

@Getter
public class NovelCommentInfoDto {
    private Long novelCommentId;
    private String content;
    private HostInfoDto hostInfo;
    private Boolean iHost;

    public NovelCommentInfoDto(NovelCommentInfoVo novelCommentInfoVo, Boolean iHost) {
        this.novelCommentId = novelCommentInfoVo.getNovelCommentId();
        this.content = novelCommentInfoVo.getContent();
        this.hostInfo = new HostInfoDto(novelCommentInfoVo.getHostInfoVO());
        this.iHost = iHost;
    }
}
