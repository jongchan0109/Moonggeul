package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphNotOwnerException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphNotOwnerException();

    private ParagraphNotOwnerException() {
        super(ErrorCode.PARAGRAPH_NOT_OWNER);
    }

}
