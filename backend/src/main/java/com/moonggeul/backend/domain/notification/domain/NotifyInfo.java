package com.moonggeul.backend.domain.notification.domain;

import com.moonggeul.backend.domain.user.domain.HostInfo;

public interface NotifyInfo {
    HostInfo getReceiver();
    HostInfo getSender();
    String getGoUrl();
    NotificationType getNotificationType();
    TargetType getTargetType();
    Long getTargetId();
    String getContent();

    void writeContent(String content);
    void writeGoUrl(String goUrl);

}
