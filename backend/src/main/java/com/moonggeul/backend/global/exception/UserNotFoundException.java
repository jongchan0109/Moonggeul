package com.moonggeul.backend.global.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class UserNotFoundException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new UserNotFoundException();

    private UserNotFoundException() {
        super(ErrorCode.USER_NOT_FOUND);
    }
}
