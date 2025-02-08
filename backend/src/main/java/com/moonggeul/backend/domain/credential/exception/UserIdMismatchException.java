package com.moonggeul.backend.domain.credential.exception;


import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class UserIdMismatchException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new UserIdMismatchException();

    private UserIdMismatchException() {
        super(ErrorCode.MISMATCH_USER_OAUTH_ID);
    }

}
