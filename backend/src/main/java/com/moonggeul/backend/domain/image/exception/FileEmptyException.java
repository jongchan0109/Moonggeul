package com.moonggeul.backend.domain.image.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class FileEmptyException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new FileEmptyException();
    private FileEmptyException() {
        super(ErrorCode.FILE_EMPTY);
    }
}
