package com.moonggeul.backend.domain.paragraph.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ParagraphAlreadyLikedException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new ParagraphAlreadyLikedException();

    private ParagraphAlreadyLikedException() {
        super(ErrorCode.PARAGRAPH_ALREADY_LIKED);
    }

}
