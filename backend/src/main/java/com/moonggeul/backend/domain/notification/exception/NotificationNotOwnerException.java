package com.moonggeul.backend.domain.notification.exception;

import com.moonggeul.backend.global.error.exception.ErrorCode;
import com.moonggeul.backend.global.error.exception.MoonggeulException;

public class NotificationNotOwnerException extends MoonggeulException {

    public static final MoonggeulException EXCEPTION = new NotificationNotOwnerException();

    private NotificationNotOwnerException() {
        super(ErrorCode.NOTIFICATION_NOT_OWNER);
    }

}
