package com.moonggeul.backend.domain.notification.domain.repository;

import com.moonggeul.backend.domain.notification.domain.Notification;
import com.moonggeul.backend.domain.notification.domain.TargetType;
import com.moonggeul.backend.domain.user.domain.User;
import feign.Param;
import java.util.Optional;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    Slice<Notification> findByReceiver(User user, Pageable pageable);

    long countByReceiverAndIsRaed(User receiver, Boolean isRead);

    @Query("SELECT n FROM Notification n WHERE n.sender.id = :senderId " +
        "AND n.receiver.id = :receiverId " +
        "AND n.targetType = :targetType " +
        "AND n.targetId = :targetId")
    Optional<Notification> findNotification(
        @Param("senderId") Long senderId,
        @Param("receiverId") Long receiverId,
        @Param("targetType") TargetType targetType,
        @Param("targetId") Long targetId);}
