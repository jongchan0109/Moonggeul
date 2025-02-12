package com.moonggeul.backend.domain.shortessay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ShortEssayNotFoundException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new ShortEssayNotFoundException();

	private ShortEssayNotFoundException() {
		super(ErrorCode.SHORT_ESSAY_NOT_FOUND);
	}

}
