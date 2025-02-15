package com.moonggeul.backend.global.utils.security;

import com.moonggeul.backend.global.exception.UnauthorizedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class SecurityUtils {

    public Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated()) {
            throw UnauthorizedException.EXCEPTION;
        }

        String principal = authentication.getName();

        if ("anonymousUser".equals(principal)) {
            throw UnauthorizedException.EXCEPTION;
        }

        try {
            return Long.valueOf(principal);
        } catch (NumberFormatException e) {
            throw UnauthorizedException.EXCEPTION;
        }

    }

}
