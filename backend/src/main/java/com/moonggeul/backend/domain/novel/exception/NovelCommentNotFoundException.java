package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NovelCommentNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new NovelCommentNotFoundException();
    private NovelCommentNotFoundException() {
        super(ErrorCode.NOVEL_COMMENT_NOT_FOUND);
    }
}
