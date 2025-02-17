package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphTimeEndException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphTimeEndException();

    private ParagraphTimeEndException() {
        super(ErrorCode.PARAGRAPH_TIME_END);
    }

}
