package com.moonggeul.backend.domain.notification.domain.repository;

import com.moonggeul.backend.domain.notification.domain.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

}
