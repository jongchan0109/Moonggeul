package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NovelLikeAlreadyExistsException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new NovelLikeAlreadyExistsException();
    private NovelLikeAlreadyExistsException() {
        super(ErrorCode.NOVEL_LIKE_ALREADY_EXISTS);
    }
}
