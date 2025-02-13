package com.moonggeul.backend.domain.image.exception;


import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class BadFileExtensionException extends MoonggeulException {
    public static final MoonggeulException EXCEPTION = new BadFileExtensionException();
    private BadFileExtensionException() {
        super(ErrorCode.BAD_FILE_EXTENSION);
    }
}
