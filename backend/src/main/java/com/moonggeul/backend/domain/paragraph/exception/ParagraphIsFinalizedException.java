package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphIsFinalizedException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphIsFinalizedException();

    private ParagraphIsFinalizedException() {
        super(ErrorCode.PARAGRAPH_IS_FINALIZED);
    }

}
