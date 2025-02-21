package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NovelNotFoundException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NovelNotFoundException();

    private NovelNotFoundException() {
        super(ErrorCode.NOVEL_NOT_FOUND);
    }

}
