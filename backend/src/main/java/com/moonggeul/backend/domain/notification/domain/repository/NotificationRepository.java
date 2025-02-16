package com.moonggeul.backend.domain.notification.domain.repository;

import com.moonggeul.backend.domain.notification.domain.Notification;
import com.moonggeul.backend.domain.user.domain.User;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    Slice<Notification> findByReceiver(User user, Pageable pageable);

    long countByReceiverAndIsRaed(User receiver, Boolean isRead);
}
