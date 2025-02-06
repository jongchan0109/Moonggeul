package com.moonggeul.backend.domain.credential.service;

import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;
import com.moonggeul.backend.global.property.OauthProperties;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;

@AllArgsConstructor
@Component("GOOGLE")
public class GoogleOauthStrategy implements OauthStrategy{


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
