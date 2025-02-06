package com.moonggeul.backend.domain.credential.service;

import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;
import com.moonggeul.backend.global.property.OauthProperties;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@AllArgsConstructor
@Component("KAKAO")
@Slf4j
public class KaKaoOauthStrategy implements OauthStrategy {

    private OauthProperties oauthProperties;
    private static final String QUERY_STRING = "/oauth/authorize?client_id=%s&redirect_uri=%s&response_type=code";

    @Override
    public OIDCDecodePayload getOIDCDecodePayload(String token) {
        return null;
    }

    @Override
    public String getOauthLink() {
        return oauthProperties.getKakaoBaseUrl()
                + String.format(
                QUERY_STRING,
                oauthProperties.getKakaoClientId(),
                oauthProperties.getKakaoRedirectUrl());
    }

    @Override
    public OauthTokenInfoDto getOauthToken(String code) {
        return null;
    }
}
