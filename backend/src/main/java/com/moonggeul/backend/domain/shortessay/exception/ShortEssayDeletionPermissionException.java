package com.moonggeul.backend.domain.shortessay.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class ShortEssayDeletionPermissionException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new ShortEssayDeletionPermissionException();

	private ShortEssayDeletionPermissionException() {
		super(ErrorCode.SHORT_ESSAY_DELETION_PERMISSION);
	}

}
