package com.moonggeul.backend.domain.credential.service;

import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

@AllArgsConstructor
@Component("KAKAO")
@Slf4j
public class KaKaoOauthStrategy implements OauthStrategy {

    @Override
    public OIDCDecodePayload getOIDCDecodePayload(String token) {
        return null;
    }

    @Override
    public String getOauthLink() {
        return "";
    }

    @Override
    public OauthTokenInfoDto getOauthToken(String code) {
        return null;
    }
}
