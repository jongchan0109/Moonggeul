package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphNotLikedException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphNotLikedException();

    private ParagraphNotLikedException() {
        super(ErrorCode.PARAGRAPH_NOT_LIKED);
    }

}
