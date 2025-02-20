package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class EssayNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new EssayNotFoundException();
    private EssayNotFoundException() {
        super(ErrorCode.ESSAY_NOT_FOUND);
    }
}
