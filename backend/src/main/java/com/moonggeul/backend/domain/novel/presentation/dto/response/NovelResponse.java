package com.moonggeul.backend.domain.novel.presentation.dto.response;

import com.moonggeul.backend.domain.novel.domain.vo.NovelInfoVo;
import com.moonggeul.backend.domain.paragraph.domain.Paragraph;
import lombok.Getter;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Getter
public class NovelResponse {

    private Long novelId;
    private String imgUrl;

    private Integer likeCount;
    private Integer commentCount;

    private String category;
    private Double rating;
    private String title;

    private LocalDateTime createdAt;
    private LocalDateTime lastModifiedAt;

    // private Boolean isLiked;

    private List<ParagraphInfoDto> paragraphInfoList;

    public NovelResponse(NovelInfoVo novelInfoVO, List<Paragraph> paragraphList) {

        novelId = novelInfoVO.getNovelId();
        title = novelInfoVO.getTitle();
        category = novelInfoVO.getCategory();
        imgUrl = novelInfoVO.getImgUrl();
        likeCount = novelInfoVO.getLikeCount();
        commentCount = novelInfoVO.getCommentCount();
        rating = novelInfoVO.getRating();
        createdAt = novelInfoVO.getCreatedAt();
        lastModifiedAt = novelInfoVO.getLastModifiedAt();
        paragraphInfoList = paragraphList.stream().map(paragraph -> new ParagraphInfoDto(paragraph.getInfo())).collect(Collectors.toList());

    }
}
