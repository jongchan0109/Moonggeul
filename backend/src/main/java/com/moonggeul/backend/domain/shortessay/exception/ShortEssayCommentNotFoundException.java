package com.moonggeul.backend.domain.shortessay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ShortEssayCommentNotFoundException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new ShortEssayCommentNotFoundException();

	private ShortEssayCommentNotFoundException() {
		super(ErrorCode.ESSAY_COMMENT_NOT_FOUND);
	}

}
