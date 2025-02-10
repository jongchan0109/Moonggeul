package com.moonggeul.backend.domain.user.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotFollowingException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new NotFollowingException();

	private NotFollowingException() {
		super(ErrorCode.NOT_FOLLOWING);
	}

}
