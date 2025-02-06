package com.moonggeul.backend.domain.credential.service;

import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthTokenInfoDto;
import com.moonggeul.backend.global.api.client.GoogleAuthClient;
import com.moonggeul.backend.global.api.dto.OauthTokenResponse;
import com.moonggeul.backend.global.property.OauthProperties;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

@AllArgsConstructor
@Component("GOOGLE")
public class GoogleOauthStrategy implements OauthStrategy{

    private final OauthProperties oauthProperties;
    private final GoogleAuthClient googleAuthClient;
    private static final String QUERY_STRING = "/o/oauth2/v2/auth?client_id=%s&redirect_uri=%s&response_type=code&scope=%s";
    private static final String scope = "https://www.googleapis.com/auth/userinfo.email";

    @Override
    public OIDCDecodePayload getOIDCDecodePayload(String token) {
        return null;
    }

    @Override
    public String getOauthLink() {

        return oauthProperties.getGoogleBaseUrl()
                + String.format(
                QUERY_STRING,
                oauthProperties.getGoogleAppId(),
                oauthProperties.getGoogleRedirectUrl(),
                scope);
    }

    @Override
    public OauthTokenInfoDto getOauthToken(String code) {
        String decodedCode = URLDecoder.decode(code, StandardCharsets.UTF_8);

        OauthTokenResponse oauthTokenResponse = googleAuthClient
                .googleAuth(
                        oauthProperties.getGoogleAppId(),
                        oauthProperties.getGoogleRedirectUrl(),
                        decodedCode,
                        oauthProperties.getGoogleClientSecret());
        return OauthTokenInfoDto.builder()
                .idToken(oauthTokenResponse.getIdToken())
                .accessToken(oauthTokenResponse.getAccessToken())
                .build();

    }
}
