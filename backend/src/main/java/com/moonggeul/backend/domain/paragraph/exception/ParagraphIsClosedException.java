package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphIsClosedException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphIsClosedException();

    private ParagraphIsClosedException() {
        super(ErrorCode.PARAGRAPH_IS_CLOSED);
    }

}
