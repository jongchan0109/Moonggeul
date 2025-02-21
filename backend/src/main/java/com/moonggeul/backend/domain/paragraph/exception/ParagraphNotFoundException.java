package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphNotFoundException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphNotFoundException();

    private ParagraphNotFoundException() {
        super(ErrorCode.PARAGRAPH_NOT_FOUND);
    }

}
