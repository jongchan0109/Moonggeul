package com.moonggeul.backend.domain.credential.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NoSuchPublicKeyException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NoSuchPublicKeyException();

    private NoSuchPublicKeyException() {
        super(ErrorCode.NO_SUCH_PUBLIC_KEY);
    }
}
