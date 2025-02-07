package com.moonggeul.backend.global.utils.user;

import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.global.exception.UserNotFoundException;
import com.moonggeul.backend.global.utils.security.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@RequiredArgsConstructor
@Service
public class UserUtilsImpl implements UserUtils{

    private final UserRepository userRepository;
    private final SecurityUtils securityUtils;

    @Override
    public User getUserById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> UserNotFoundException.EXCEPTION);
    }

    @Override
    public User getUserFromSecurityContext() {
        Long currentUserId = securityUtils.getCurrentUserId();
        return getUserById(currentUserId);
    }

}
