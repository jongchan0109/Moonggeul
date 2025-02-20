package com.moonggeul.backend.domain.shortessay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ShortEssayCommentDeletionPermissionException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new ShortEssayCommentDeletionPermissionException();

	private ShortEssayCommentDeletionPermissionException() {
		super(ErrorCode.SHORT_ESSAY_COMMENT_DELETION_PERMISSION);
	}

}
