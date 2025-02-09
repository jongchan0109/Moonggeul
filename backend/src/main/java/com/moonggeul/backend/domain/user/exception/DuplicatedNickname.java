package com.moonggeul.backend.domain.user.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class DuplicatedNickname extends MoonggeulException {

    public static MoonggeulException EXCEPTION = new DuplicatedNickname();

    private DuplicatedNickname() {
        super(ErrorCode.DUPLICATED_NICKNAME);
    }
}