package com.moonggeul.backend.global.utils.user;

import com.moonggeul.backend.domain.user.domain.User;

public interface UserUtils {

    User getUserById(Long id);

    User getUserFromSecurityContext();

}
