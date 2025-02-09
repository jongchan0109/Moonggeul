package com.moonggeul.backend.domain.user.domain;

import com.moonggeul.backend.domain.user.domain.vo.UserInfoVo;
import com.moonggeul.backend.global.database.BaseEntity;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Table(name = "users")
@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class User extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "user_id")
    private Long id;

    private String nickname;

    private String oauthProvider;

    private String oauthId;

    private String profileImgUrl;

    private String biography;

    @Enumerated(EnumType.STRING)
    private final AccountRole accountRole = AccountRole.USER;

    @Builder
    public User(
            String nickname,
            String oauthProvider,
            String oauthId,
            String profileImgUrl
    ) {
        this.nickname = nickname;
        this.oauthProvider = oauthProvider;
        this.oauthId = oauthId;
        this.profileImgUrl = profileImgUrl;
    }

    public UserInfoVo getUserInfo() {
        return UserInfoVo.builder()
            .userId(id)
            .nickname(nickname)
            .role(accountRole.getValue())
            .oauthProvider(oauthProvider)
            .oauthId(oauthId)
            .profileImgUrl(profileImgUrl)
            .biography(biography)
            .createdAt(getCreatedAt())
            .lastModifiedAt(getLastModifiedAt())
            .build();
    }

    public void update(String nickname, String profileImgUrl, String biography) {
        this.nickname = nickname;
        this.profileImgUrl = profileImgUrl;
        this.biography = biography;
    }
}
