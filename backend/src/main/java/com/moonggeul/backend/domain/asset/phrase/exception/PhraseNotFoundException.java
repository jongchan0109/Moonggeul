package com.moonggeul.backend.domain.asset.phrase.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class PhraseNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new PhraseNotFoundException();
    private PhraseNotFoundException() {
        super(ErrorCode.PHRASE_NOT_FOUND);
    }
}
