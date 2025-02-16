package com.moonggeul.backend.domain.notification.domain.repository;

import java.util.Map;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

public interface EmitterRepository {

    SseEmitter save(String emitterId, SseEmitter sseEmitter);

    void deleteById(String emitterId);

    Map<String, Object> findAllEventCacheStartWithByUserId(Long userId);
}
