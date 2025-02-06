package com.moonggeul.backend.domain.credential.presentation;

import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthLoginLinkResponse;
import com.moonggeul.backend.domain.credential.service.CredentialService;
import com.moonggeul.backend.domain.credential.service.OauthProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/credentials")
@RequiredArgsConstructor
@Slf4j
public class CredentialController {

    private final CredentialService credentialService;

    @GetMapping("/oauth/link/kakao")
    public OauthLoginLinkResponse getKakaoOauthLink() {
        return new OauthLoginLinkResponse(credentialService.getOauthLink(OauthProvider.KAKAO));
    }

}
