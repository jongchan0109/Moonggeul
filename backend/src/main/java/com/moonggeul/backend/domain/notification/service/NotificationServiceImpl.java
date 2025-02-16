package com.moonggeul.backend.domain.notification.service;

import static io.lettuce.core.RedisURI.DEFAULT_TIMEOUT;

import com.moonggeul.backend.domain.notification.domain.Notification;
import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.notification.domain.repository.EmitterRepository;
import com.moonggeul.backend.domain.notification.domain.repository.NotificationRepository;
import com.moonggeul.backend.domain.notification.exception.NotificationNotOwnerException;
import com.moonggeul.backend.domain.notification.presentation.dto.NotificationDetailResponse;
import com.moonggeul.backend.domain.notification.presentation.dto.NotificationSizeResponse;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.global.exception.UserNotFoundException;
import java.io.IOException;
import java.util.Map;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Transactional
@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final EmitterRepository emitterRepository;
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @Override
    public SseEmitter subscribe(Long userId, String lastEventId) {

        String emitterId = makeTimeIncludeId(userId);
        SseEmitter emitter = emitterRepository.save(emitterId, new SseEmitter(DEFAULT_TIMEOUT * 1000 * 1000));
        emitter.onCompletion(() -> emitterRepository.deleteById(emitterId));
        emitter.onTimeout(() -> emitterRepository.deleteById(emitterId));

        String eventId = makeTimeIncludeId(userId);
        sendNotification(emitter, eventId, emitterId, "EventStream Created.");

        if (hasLostData(lastEventId)) {
            sendLostData(lastEventId, userId, emitterId, emitter);
        }

        return emitter;
    }

    @Override
    public void send(HostInfo receiver, HostInfo sender, NotificationType notificationType, TargetType targetType,
        Long targetId, String content, String url) {

        User receiverUser = userRepository.findById(receiver.getUserId()).orElseThrow(() -> UserNotFoundException.EXCEPTION);
        User sendUser = userRepository.findById(sender.getUserId()).orElseThrow(() -> UserNotFoundException.EXCEPTION);

        Notification notification = notificationRepository.save(
            createNotification(receiverUser, sendUser, notificationType, targetType, targetId, content, url));

        Long userId = receiver.getUserId();
        String eventId = userId + "_" + System.currentTimeMillis();
        Map<String, SseEmitter> emitters = emitterRepository.findAllEmitterStartWithByUserId(userId);
        emitters.forEach(
            (key, emitter) -> {
                emitterRepository.saveEventCache(key, notification);
                sendNotification(emitter, eventId, key,
                    new NotificationDetailResponse(notification.getNotificationInfo()));
            }
        );
    }

    @Override
    public Slice<NotificationDetailResponse> getUsersNotifications(User user, Pageable pageable) {
        Slice<Notification> notifications = notificationRepository.findByReceiver(user, pageable);
        return notifications.map(notification ->
            new NotificationDetailResponse(notification.getNotificationInfo()));
    }

    @Override
    public NotificationSizeResponse getNotificationSize(User user) {
        long count = notificationRepository.countByReceiverAndIsRaed(user, false);
        return new NotificationSizeResponse(count);
    }

    @Override
    public void readNotification(Long notificationId, User user) {
        Notification notification = notificationRepository.findById(notificationId).orElseThrow(RuntimeException::new);

        if (!notification.getReceiver().getId().equals(user.getId())) {
            throw NotificationNotOwnerException.EXCEPTION;
        }

        notification.read();
    }

    @Override
    public void deleteNotification(Long senderId, Long receiverId, TargetType targetType,
        Long targetId) {

        Optional<Notification> notificationOpt = notificationRepository.findNotification(
            senderId, receiverId, targetType, targetId);

        if (notificationOpt.isEmpty()) {
            return;
        }

        Notification notification = notificationOpt.get();
        notificationRepository.delete(notification);
    }

    private Notification createNotification(User receiver, User sender, NotificationType notificationType,
        TargetType targetType, Long targetId, String content, String url) {
        return Notification.builder()
            .receiver(receiver)
            .sender(sender)
            .notificationType(notificationType)
            .targetType(targetType)
            .targetId(targetId)
            .content(content)
            .url(url)
            .build();
    }

    private void sendLostData(String lastEventId, Long userId, String emitterId, SseEmitter emitter) {
        Map<String, Object> eventCaches = emitterRepository.findAllEventCacheStartWithByUserId(userId);
        eventCaches.entrySet().stream()
            .filter(entry -> lastEventId.compareTo(entry.getKey()) < 0)
            .forEach(entry -> sendNotification(emitter, entry.getKey(), emitterId, entry.getValue()));
    }

    private boolean hasLostData(String lastEventId) {
        return !lastEventId.isEmpty();
    }


    private void sendNotification(SseEmitter emitter, String eventId, String emitterId, Object data) {
        try {
            emitter.send(SseEmitter.event()
                .id(eventId)
                .name("sse")
                .data(data)
            );
        } catch (IOException exception) {
            emitterRepository.deleteById(emitterId);
        }
    }

    private String makeTimeIncludeId(Long userId) {
        return userId + "_" + System.currentTimeMillis();
    }
}
