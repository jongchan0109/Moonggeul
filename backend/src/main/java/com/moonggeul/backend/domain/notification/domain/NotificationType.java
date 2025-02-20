package com.moonggeul.backend.domain.notification.domain;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public enum NotificationType {

    LIKE("좋아요"), FOLLOW("팔로우");
    private final String value;
}
