package com.moonggeul.backend.domain.user.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class CannotFollowSelfException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new CannotFollowSelfException();

	private CannotFollowSelfException() {
		super(ErrorCode.CANNOT_FOLLOW_SELF);
	}
}
