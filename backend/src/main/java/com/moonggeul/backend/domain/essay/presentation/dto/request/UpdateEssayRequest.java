package com.moonggeul.backend.domain.essay.presentation.dto.request;

import com.moonggeul.backend.domain.essay.service.dto.UpdateEssayDto;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UpdateEssayRequest {

    private String title;

    private String content;

    public UpdateEssayDto toUpdateEssayDto() {
        return new UpdateEssayDto(
                title,
                content);
    }
}
