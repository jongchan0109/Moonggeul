package com.moonggeul.backend.global.exception;


import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class UnauthorizedException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new UnauthorizedException();

    private UnauthorizedException() {
        super(ErrorCode.NECESSARY_LOGIN);
    }
}
