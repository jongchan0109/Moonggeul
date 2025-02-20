package com.moonggeul.backend.domain.notification.presentation;

import com.moonggeul.backend.domain.notification.presentation.dto.NotificationDetailResponse;
import com.moonggeul.backend.domain.notification.presentation.dto.NotificationSizeResponse;
import com.moonggeul.backend.domain.notification.service.NotificationService;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final UserUtils userUtils;
    private final NotificationService notificationService;

    @GetMapping(value = "/subscribe", produces = "text/event-stream")
    public SseEmitter subscribe(
        @RequestHeader(value = "Last-Event-ID", required = false, defaultValue = "") String lastEventId) {
        User user = userUtils.getUserFromSecurityContext();
        return notificationService.subscribe(user.getId(), lastEventId);
    }

    @GetMapping
    public Slice<NotificationDetailResponse> getNotifications(
        @PageableDefault(sort = "id", direction = Sort.Direction.DESC) Pageable pageable) {
        User user = userUtils.getUserFromSecurityContext();
        return notificationService.getUsersNotifications(user, pageable);
    }

    @GetMapping("/size")
    public NotificationSizeResponse getSize() {
        User user = userUtils.getUserFromSecurityContext();
        return notificationService.getNotificationSize(user);
    }

    @GetMapping("/{notificationId}")
    public void readNotification(@PathVariable Long notificationId) {
        User user = userUtils.getUserFromSecurityContext();
        notificationService.readNotification(notificationId, user);
    }

}
