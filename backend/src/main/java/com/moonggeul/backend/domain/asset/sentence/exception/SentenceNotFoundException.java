package com.moonggeul.backend.domain.asset.sentence.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class SentenceNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new SentenceNotFoundException();
    private SentenceNotFoundException() {
        super(ErrorCode.SENTENCE_NOT_FOUND);
    }
}
