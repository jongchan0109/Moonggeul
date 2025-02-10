package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotEssayHostException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NotEssayHostException();
    private NotEssayHostException() {
        super(ErrorCode.ESSAY_NOT_HOST);
    }
}
