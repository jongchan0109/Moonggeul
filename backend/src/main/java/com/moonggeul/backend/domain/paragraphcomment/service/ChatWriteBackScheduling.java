package com.moonggeul.backend.domain.paragraphcomment.service;


import com.moonggeul.backend.domain.paragraph.domain.repository.ParagraphRepository;
import com.moonggeul.backend.domain.paragraphcomment.domain.repository.ChatJdbcRepository;
import com.moonggeul.backend.domain.paragraphcomment.presentation.dto.request.ChatMessageSaveDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.*;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class ChatWriteBackScheduling {

    private final RedisTemplate<String, Object> redisTemplate;
    private final RedisTemplate<String, ChatMessageSaveDto> chatRedisTemplate;
    private final ChatJdbcRepository chatJdbcRepository;
    private final ParagraphRepository paragraphRepository;

    @Transactional
    public void writeBack() {
        log.info("------Scheduling start------");

        BoundZSetOperations<String, ChatMessageSaveDto> setOperations = chatRedisTemplate.boundZSetOps("NEW_CHAT");
        ScanOptions scanOptions = ScanOptions.scanOptions().build();

        List<ChatMessageSaveDto> chatList = new ArrayList<>();
        try (Cursor<ZSetOperations.TypedTuple<ChatMessageSaveDto>> cursor = setOperations.scan(scanOptions)) {
            while (cursor.hasNext()) {
                ZSetOperations.TypedTuple<ChatMessageSaveDto> chatMessageDto = cursor.next();
                ChatMessageSaveDto chatMessage = chatMessageDto.getValue();

//                if (paragraphRepository.existsById(Long.valueOf(chatMessage.getParagraphId()))) {
//                    chatList.add(chatMessage);
//                }

                if (chatMessage.getParagraphId() != null && paragraphRepository.existsById(Long.valueOf(chatMessage.getParagraphId()))) {
                    chatList.add(chatMessage);
                }


            }

            // 데이터를 데이터베이스에 일괄 삽입합니다.
            chatJdbcRepository.batchInsertRoomInventories(chatList);

            // Redis의 데이터를 삭제합니다.
             redisTemplate.delete("NEW_CHAT");

        } catch (Exception e) {
            log.error("Error during scheduling: ", e);
        }

        log.info("-----Scheduling done------");
    }
}