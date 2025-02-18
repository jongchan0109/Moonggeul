package com.moonggeul.backend.domain.image.presentation;

import com.moonggeul.backend.domain.image.presentation.dto.UploadImageResponse;
import com.moonggeul.backend.domain.image.service.ImageUtils;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.global.utils.user.UserUtils;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RequiredArgsConstructor
@RequestMapping("/api/v1/images")
@RestController
@Slf4j
public class ImageController {

    private final ImageUtils imageUtils;
    private final UserUtils userUtils;

    @PostMapping("/upload")
    public UploadImageResponse uploadImage(
            @RequestPart MultipartFile file) {
        log.info("=======================Image_upload===========================");
        log.info("==============================================================");
        log.info("file = {}",file);
        User user = userUtils.getUserFromSecurityContext();
        return imageUtils.uploadImage(file, user);
    }
}
