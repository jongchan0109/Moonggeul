package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class EssayCommentNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new EssayCommentNotFoundException();
    private EssayCommentNotFoundException() {
        super(ErrorCode.ESSAY_COMMENT_NOT_FOUND);
    }
}
