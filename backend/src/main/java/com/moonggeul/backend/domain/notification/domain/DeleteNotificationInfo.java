package com.moonggeul.backend.domain.notification.domain;

import com.moonggeul.backend.domain.user.domain.HostInfo;

public interface DeleteNotificationInfo {

    HostInfo getReceiver();
    HostInfo getSender();
    TargetType getTargetType();
    Long getTargetId();

}
