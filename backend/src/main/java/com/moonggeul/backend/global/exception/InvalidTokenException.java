package com.moonggeul.backend.global.exception;


import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class InvalidTokenException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new InvalidTokenException();

    private InvalidTokenException() {
        super(ErrorCode.INVALID_TOKEN);
    }


}
