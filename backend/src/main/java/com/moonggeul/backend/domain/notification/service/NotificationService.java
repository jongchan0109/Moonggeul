package com.moonggeul.backend.domain.notification.service;

import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

public interface NotificationService {

    SseEmitter subscribe(Long id, String lastEventId);

    void send(HostInfo receiver, HostInfo sender, NotificationType notificationType, TargetType targetType, Long targetId, String content, String goUrl);
}
