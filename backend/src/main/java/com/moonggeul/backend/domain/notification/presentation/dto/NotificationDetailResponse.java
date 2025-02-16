package com.moonggeul.backend.domain.notification.presentation.dto;

import com.moonggeul.backend.domain.notification.domain.vo.NotificationInfoVo;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Getter;

@Getter
public class NotificationDetailResponse {

    private final Long notificationId;

    private final String content;

    private final String url;

    private final Boolean isRead;

    private final HostInfo senderInfo;

    private final LocalDateTime createdAt;

    private final LocalDateTime lastModifiedAt;

    private final String notificationType;

    @Builder
    public NotificationDetailResponse(NotificationInfoVo notificationInfoVo) {
        this.notificationId = notificationInfoVo.getNotificationId();
        this.content = notificationInfoVo.getContent();
        this.url = notificationInfoVo.getUrl();
        this.isRead = notificationInfoVo.getIsRead();
        this.createdAt = notificationInfoVo.getCreatedAt();
        this.lastModifiedAt = notificationInfoVo.getLastModifiedAt();
        this.notificationType = notificationInfoVo.getType();

        this.senderInfo = new HostInfo(notificationInfoVo.getSenderId(), notificationInfoVo.getSenderNickname(),
            notificationInfoVo.getSenderProfileImgUrl());
    }
}
