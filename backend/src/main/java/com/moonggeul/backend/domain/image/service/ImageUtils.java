package com.moonggeul.backend.domain.image.service;

import com.moonggeul.backend.domain.image.presentation.dto.UploadImageResponse;
import com.moonggeul.backend.domain.user.domain.User;

import org.springframework.web.multipart.MultipartFile;

public interface ImageUtils {

    void delete(String objectName);

    UploadImageResponse uploadImage(MultipartFile file, User user);

    
}
