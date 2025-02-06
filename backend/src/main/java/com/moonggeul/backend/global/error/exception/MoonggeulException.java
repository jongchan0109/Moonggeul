package com.moonggeul.backend.global.error.exception;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class MoonggeulException extends RuntimeException{

    private ErrorCode errorCode;
}
