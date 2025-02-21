package com.moonggeul.backend.domain.image.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class FileOversizeException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new FileOversizeException();

    private FileOversizeException() {
        super(ErrorCode.FILE_OVER_SIZE);
    }
}
