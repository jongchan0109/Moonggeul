package com.moonggeul.backend.domain.credential.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotNullTokenException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NotNullTokenException();

    private NotNullTokenException() {
        super(ErrorCode.NOT_NULL_TOKEN);
    }

}
