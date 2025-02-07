package com.moonggeul.backend.global.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class RSAAlgorithmException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new RSAAlgorithmException();


    private RSAAlgorithmException() {
        super(ErrorCode.NO_SUCH_RSA_ALGORITHM);
    }
}
