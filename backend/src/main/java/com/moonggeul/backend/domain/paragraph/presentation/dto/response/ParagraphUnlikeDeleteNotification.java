package com.moonggeul.backend.domain.paragraph.presentation.dto.response;

import com.moonggeul.backend.domain.notification.domain.DeleteNotificationInfo;
import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import lombok.Builder;
import lombok.Getter;

@Getter
public class ParagraphUnlikeDeleteNotification implements DeleteNotificationInfo {

    private final HostInfo receiver;
    private final HostInfo sender;
    private final NotificationType notificationType;
    private final TargetType targetType;
    private final Long targetId;

    @Builder
    public ParagraphUnlikeDeleteNotification(HostInfo receiver, HostInfo sender, Long targetId) {
        this.receiver = receiver;
        this.sender = sender;
        this.notificationType = NotificationType.LIKE;
        this.targetType = TargetType.PARAGRAPH;
        this.targetId = targetId;
    }


}
