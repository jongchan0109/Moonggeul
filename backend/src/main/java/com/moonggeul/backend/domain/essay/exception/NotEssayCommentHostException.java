package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotEssayCommentHostException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NotEssayCommentHostException();
    private NotEssayCommentHostException() {
        super(ErrorCode.ESSAY_COMMENT_NOT_HOST);
    }
}
