package com.moonggeul.backend.global.security;

import com.moonggeul.backend.global.exception.ExpiredTokenException;
import com.moonggeul.backend.global.exception.InvalidTokenException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@RequiredArgsConstructor
public class JwtTokenFilter extends OncePerRequestFilter {

    private final JwtTokenProvider jwtTokenProvider;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String token = jwtTokenProvider.resolveToken(request);

        if (token == null) {
            throw InvalidTokenException.EXCEPTION;  // 401 예외 발생
        }

        try {
            Authentication authentication = jwtTokenProvider.getAuthentication(token);
            SecurityContextHolder.getContext().setAuthentication(authentication);
        } catch (ExpiredTokenException e) {
            throw ExpiredTokenException.EXCEPTION; // 401 응답
        } catch (InvalidTokenException e) {
            throw InvalidTokenException.EXCEPTION; // 401 응답
        }

        filterChain.doFilter(request, response);
    }
}
