package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotNovelCommentHostException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NotNovelCommentHostException();
    private NotNovelCommentHostException() {
        super(ErrorCode.NOVEL_COMMENT_NOT_HOST);
    }
}
