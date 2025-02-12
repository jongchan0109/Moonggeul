package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class EssayLikeNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new EssayLikeNotFoundException();
    private EssayLikeNotFoundException() {
        super(ErrorCode.ESSAY_LIKE_NOT_FOUND);
    }
}
