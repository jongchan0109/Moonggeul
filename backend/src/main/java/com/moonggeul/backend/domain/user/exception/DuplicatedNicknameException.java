package com.moonggeul.backend.domain.user.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class DuplicatedNicknameException extends MoonggeulException {

    public static MoonggeulException EXCEPTION = new DuplicatedNicknameException();

    private DuplicatedNicknameException() {
        super(ErrorCode.DUPLICATED_NICKNAME);
    }
}