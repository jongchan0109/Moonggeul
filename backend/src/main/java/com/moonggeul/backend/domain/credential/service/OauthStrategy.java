package com.moonggeul.backend.domain.credential.service;


import com.moonggeul.backend.domain.credential.presentation.dto.request.UnlinkRequest;
import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;
import com.moonggeul.backend.global.api.dto.UserInfoToOauthDto;

public interface OauthStrategy {
    OIDCDecodePayload getOIDCDecodePayload(String token);

    String getOauthLink();

    OauthTokenInfoDto getOauthToken(String code);

    UserInfoToOauthDto getUserInfo(String oauthAccessToken);

    void unLink(UnlinkRequest unlinkRequest);

}
