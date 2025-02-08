package com.moonggeul.backend.domain.credential.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class RefreshTokenExpiredException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new RefreshTokenExpiredException();

    private RefreshTokenExpiredException() {
        super(ErrorCode.REFRESH_TOKEN_EXPIRED_TOKEN);
    }
}
