package com.moonggeul.backend.domain.credential.service;


import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;

public interface OauthStrategy {
    OIDCDecodePayload getOIDCDecodePayload(String token);

    String getOauthLink();

    OauthTokenInfoDto getOauthToken(String code);

}
