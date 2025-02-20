package com.moonggeul.backend.domain.user.domain;

import java.util.ArrayList;
import java.util.List;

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

    @OneToMany(mappedBy = "toUser", cascade = CascadeType.ALL)
    private final List<Follow> followerList = new ArrayList<>();

    @OneToMany(mappedBy = "fromUser", cascade = CascadeType.ALL)
    private final List<Follow> followingList = new ArrayList<>();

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
            .followerCount(followerList.size())
            .followingCount(followingList.size())
            .createdAt(getCreatedAt())
            .lastModifiedAt(getLastModifiedAt())
            .build();
    }

    public void update(String nickname, String profileImgUrl, String biography) {
        this.nickname = nickname;
        this.profileImgUrl = profileImgUrl;
        this.biography = biography;
    }

    public void addFollowingList(Follow follow) {
        this.followingList.add(follow);
    }

    public void addFollowerList(Follow follow) {
        this.followerList.add(follow);
    }

    public void removeFollowing(Follow follow) {
        this.followingList.remove(follow);
    }

    public void removeFollower(Follow follow) {
        this.followerList.remove(follow);
    }
}
