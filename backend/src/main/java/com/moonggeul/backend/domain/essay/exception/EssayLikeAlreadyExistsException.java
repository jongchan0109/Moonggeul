package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class EssayLikeAlreadyExistsException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new EssayLikeAlreadyExistsException();
    private EssayLikeAlreadyExistsException() {
        super(ErrorCode.ESSAY_LIKE_ALREADY_EXISTS);
    }
}
