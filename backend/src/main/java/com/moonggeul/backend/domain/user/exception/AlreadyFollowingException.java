package com.moonggeul.backend.domain.user.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class AlreadyFollowingException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new AlreadyFollowingException();

	private AlreadyFollowingException() {
		super(ErrorCode.ALREADY_FOLLOWING);
	}

}
