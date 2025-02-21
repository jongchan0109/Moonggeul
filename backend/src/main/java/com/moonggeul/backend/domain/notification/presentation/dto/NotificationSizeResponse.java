package com.moonggeul.backend.domain.notification.presentation.dto;

import lombok.Getter;

@Getter
public class NotificationSizeResponse {

    private final Long unreadCount;

    public NotificationSizeResponse(Long unreadCount) {
        this.unreadCount = unreadCount;
    }
}
