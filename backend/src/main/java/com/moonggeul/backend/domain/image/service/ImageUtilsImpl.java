package com.moonggeul.backend.domain.image.service;

import com.amazonaws.services.s3.AmazonS3;
import com.moonggeul.backend.domain.image.presentation.dto.UploadImageResponse;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@RequiredArgsConstructor
@Service
@Slf4j
public class ImageUtilsImpl implements ImageUtils{

    @Value("${aws.s3.bucket}")
    private String bucket;

    @Value("${aws.s3.base-url}")
    private String baseUrl;

    private final AmazonS3 amazonS3;

    @Override
    public UploadImageResponse uploadImage(MultipartFile file) {
        return null;
    }

    @Override
    public void delete(String profilePath) {
        String objectName = getBucketKey(profilePath);
        amazonS3.deleteObject(bucket, objectName);
    }

    public String getBucketKey(String profilePath){
        return profilePath.substring(profilePath.lastIndexOf('/') + 1);
    }
}
