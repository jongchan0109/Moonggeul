package com.moonggeul.backend.domain.novel.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NovelIsEndException extends MoonggeulException {

	public static final MoonggeulException EXCEPTION = new NovelIsEndException();

	private NovelIsEndException() {
		super(ErrorCode.NOVEL_IS_END);
	}

}
