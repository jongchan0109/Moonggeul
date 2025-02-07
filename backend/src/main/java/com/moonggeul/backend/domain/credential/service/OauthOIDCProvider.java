package com.moonggeul.backend.domain.credential.service;

import com.moonggeul.backend.domain.credential.exception.NoSuchPublicKeyException;
import com.moonggeul.backend.global.api.dto.OIDCKeyDto;
import com.moonggeul.backend.global.api.dto.OIDCKeysResponse;
import com.moonggeul.backend.global.security.JwtOIDCProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
@Slf4j
public class OauthOIDCProvider {

    private final JwtOIDCProvider jwtOIDCProvider;

    private String getKidFromParsedJwtIdToken(String token, String iss, String aud) {
        log.info(iss, aud);
        return jwtOIDCProvider.getKidFromParsedJwtHeader(token, iss, aud);
    }

    public OIDCDecodePayload getPayloadFromIdToken(
            String token, String iss, String aud, OIDCKeysResponse oidcPublicKeysResponse) {
        String kid = getKidFromParsedJwtIdToken(token, iss, aud);

        Optional<OIDCKeyDto> matchedKeyOpt = oidcPublicKeysResponse.getKeys().stream()
                .filter(o -> o.getKid().equals(kid))
                .findFirst();

        if (!matchedKeyOpt.isPresent()) {
            throw NoSuchPublicKeyException.EXCEPTION;
        }

        OIDCKeyDto matchedKey = matchedKeyOpt.get();
        return (OIDCDecodePayload)
                jwtOIDCProvider.getOIDCTokenBody(token, matchedKey.getN(), matchedKey.getE());
    }


}