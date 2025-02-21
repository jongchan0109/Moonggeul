package com.moonggeul.backend.domain.notification.service;

import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.notification.presentation.dto.NotificationDetailResponse;
import com.moonggeul.backend.domain.notification.presentation.dto.NotificationSizeResponse;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.User;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

public interface NotificationService {

    SseEmitter subscribe(Long id, String lastEventId);

    void send(HostInfo receiver, HostInfo sender, NotificationType notificationType, TargetType targetType, Long targetId, String content, String goUrl);

    Slice<NotificationDetailResponse> getUsersNotifications(User user, Pageable pageable);

    NotificationSizeResponse getNotificationSize(User user);

    void readNotification(Long notificationId, User user);

    void deleteNotification(Long senderId, Long receiverId, TargetType targetType, Long targetId);

}
