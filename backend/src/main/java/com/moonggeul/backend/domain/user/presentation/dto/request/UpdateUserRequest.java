package com.moonggeul.backend.domain.user.presentation.dto.request;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UpdateUserRequest {

    private String nickname;
    private String profileImgUrl;
    private String biography;

}
