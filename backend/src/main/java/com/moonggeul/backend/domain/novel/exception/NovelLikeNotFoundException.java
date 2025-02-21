package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NovelLikeNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new NovelLikeNotFoundException();
    private NovelLikeNotFoundException() {
        super(ErrorCode.NOVEL_LIKE_NOT_FOUND);
    }
}
