package com.moonggeul.backend.domain.credential.presentation;

import com.moonggeul.backend.domain.credential.presentation.dto.request.OauthCodeRequest;
import com.moonggeul.backend.domain.credential.presentation.dto.request.TokenRefreshRequest;
import com.moonggeul.backend.domain.credential.presentation.dto.response.AfterOauthResponse;
import com.moonggeul.backend.domain.credential.presentation.dto.response.AuthTokensResponse;
import com.moonggeul.backend.domain.credential.presentation.dto.response.CheckRegisteredResponse;
import com.moonggeul.backend.domain.credential.presentation.dto.response.OauthLoginLinkResponse;
import com.moonggeul.backend.domain.credential.service.CredentialService;
import com.moonggeul.backend.domain.credential.service.OauthProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;


@Slf4j
@RequiredArgsConstructor
@RequestMapping("/api/v1/credentials")
@RestController
public class CredentialController {

    private final CredentialService credentialService;

    @PostMapping("/test-login/{userId}")
    public AuthTokensResponse loginTest(@PathVariable("userId") Long userId){
        return credentialService.testLogin(userId);
    }

    @PostMapping("/sign-up-test")
    public void signUptTest(){
        credentialService.singUpTest();
    }

    @GetMapping("/oauth/link/kakao")
    public OauthLoginLinkResponse getKakaoOauthLink() {
        return new OauthLoginLinkResponse(credentialService.getOauthLink(OauthProvider.KAKAO));
    }

    @GetMapping("/oauth/kakao")
    public RedirectView kakaoAuth(OauthCodeRequest oauthCodeRequest) {
        log.info("code = {}",oauthCodeRequest.getCode());
        AfterOauthResponse tokenToCode = credentialService.getTokenToCode(OauthProvider.KAKAO, oauthCodeRequest.getCode());
        return new RedirectView("https://i12b206.p.ssafy.io/authCallback?idToken=" +
                tokenToCode.getIdToken() + "&accessToken=" + tokenToCode.getAccessToken());
    }

    @GetMapping("/oauth/link/google")
    public OauthLoginLinkResponse getGoogleOauthLink() {
        return new OauthLoginLinkResponse(credentialService.getOauthLink(OauthProvider.GOOGLE));
    }

    @GetMapping("/oauth/google")
    public RedirectView googleAuth(OauthCodeRequest oauthCodeRequest) {
        log.info("code = {}",oauthCodeRequest.getCode());
        AfterOauthResponse tokenToCode = credentialService.getTokenToCode(OauthProvider.GOOGLE, oauthCodeRequest.getCode());
        return new RedirectView("https://i12b206.p.ssafy.io/authCallback?idToken=" +
                tokenToCode.getIdToken() + "&accessToken=" + tokenToCode.getAccessToken());
    }

    @GetMapping("/oauth/valid/register")
    public CheckRegisteredResponse valid(
            @RequestParam("idToken") String token,
            @RequestParam("provider") OauthProvider oauthProvider) {
        log.info("controller token = {}",token);
        return credentialService.getUserAvailableRegister(token, oauthProvider);
    }

    @PostMapping
    public AuthTokensResponse registerUser(
            @RequestParam("idToken") String token,
            @RequestParam("provider") OauthProvider oauthProvider
            ) {

        log.info("=========== register api start ============");
        log.info("[controller] register token = {}",token);
        return credentialService.registerUserByOCIDToken(token, oauthProvider);
    }

    @PostMapping("/login")
    public AuthTokensResponse loginUser(
            @RequestParam("idToken") String token,
            @RequestParam("provider") OauthProvider oauthProvider) {
        return credentialService.loginUserByOCIDToken(token, oauthProvider);
    }

    @PostMapping("/logout")
    public void logout() {
        credentialService.logout();
    }

    @PostMapping("/refresh")
    public AuthTokensResponse refreshingToken(
            @RequestBody TokenRefreshRequest tokenRefreshRequest) {
        return credentialService.tokenRefresh(tokenRefreshRequest.getRefreshToken());
    }

//    @DeleteMapping
//    public void deleteUser(@RequestParam(value = "oauth_access_token", required = false) String token) {
//        credentialService.deleteUser(token);
//    }

    @DeleteMapping
    public void deleteUser() {
        credentialService.delete();
    }

}
