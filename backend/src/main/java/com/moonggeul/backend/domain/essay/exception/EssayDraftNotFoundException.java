package com.moonggeul.backend.domain.essay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class EssayDraftNotFoundException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new EssayDraftNotFoundException();
    private EssayDraftNotFoundException() {
        super(ErrorCode.ESSAY_DRAFT_NOT_FOUND);
    }
}
