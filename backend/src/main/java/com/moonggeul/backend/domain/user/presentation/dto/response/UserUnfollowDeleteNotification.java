package com.moonggeul.backend.domain.user.presentation.dto.response;

import com.moonggeul.backend.domain.notification.domain.DeleteNotificationInfo;
import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import lombok.Builder;
import lombok.Getter;

@Getter
public class UserUnfollowDeleteNotification implements DeleteNotificationInfo {

    private final HostInfo receiver;
    private final HostInfo sender;
    private final NotificationType notificationType;
    private final TargetType targetType;
    private final Long targetId;

    @Builder
    public UserUnfollowDeleteNotification(HostInfo receiver, HostInfo sender, Long targetId) {
        this.receiver = receiver;
        this.sender = sender;
        this.notificationType = NotificationType.FOLLOW;
        this.targetType = null;
        this.targetId = targetId;
    }

}
