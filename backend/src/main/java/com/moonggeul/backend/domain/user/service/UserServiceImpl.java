package com.moonggeul.backend.domain.user.service;

import com.moonggeul.backend.domain.notification.domain.NotificationType;
import com.moonggeul.backend.domain.user.domain.Follow;
import com.moonggeul.backend.domain.user.domain.HostInfo;
import com.moonggeul.backend.domain.user.domain.User;
import com.moonggeul.backend.domain.user.domain.repository.FollowRepository;
import com.moonggeul.backend.domain.user.domain.repository.UserRepository;
import com.moonggeul.backend.domain.user.exception.AlreadyFollowingException;
import com.moonggeul.backend.domain.user.exception.CannotFollowSelfException;
import com.moonggeul.backend.domain.user.exception.DuplicatedNicknameException;
import com.moonggeul.backend.domain.user.exception.NotFollowingException;
import com.moonggeul.backend.domain.user.presentation.dto.request.UpdateUserRequest;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserDetailResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserFollowNotification;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserSimpleResponse;
import com.moonggeul.backend.domain.user.presentation.dto.response.UserUnfollowDeleteNotification;
import com.moonggeul.backend.global.aop.DeleteNotification;
import com.moonggeul.backend.global.aop.Notify;
import com.moonggeul.backend.global.exception.UserNotFoundException;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final UserRepository userRepository;
	private final FollowRepository followRepository;

	@Transactional(readOnly = true)
	public UserDetailResponse getUserInfo(Long id, User user) {
		User findUser = getUser(id);
		user = getUser(user.getId());
		UserDetailResponse userDetailResponse = new UserDetailResponse(findUser.getUserInfo());
		return checkIsOwnerAndFollowing(userDetailResponse, findUser.getId(), user);
	}

	@Transactional
	@Override
	public UserDetailResponse updateUserInfo(UpdateUserRequest updateUserRequest, User user) {
		User updateUser = getUser(user.getId());

		if (!updateUser.getNickname().equals(updateUserRequest.getNickname())) {
			validateDuplicatedNickname(updateUserRequest.getNickname());
		}
		updateUser.update(updateUserRequest.getNickname(), updateUserRequest.getProfileImgUrl(),
			updateUserRequest.getBiography());
		UserDetailResponse userDetailResponse = new UserDetailResponse(updateUser.getUserInfo());
		return checkIsOwnerAndFollowing(userDetailResponse, updateUser.getId(), updateUser);
	}

	@Transactional(readOnly = true)
	@Override
	public Slice<UserSimpleResponse> findAll(String nickname, Pageable pageable, User currentUser) {
		Slice<User> all;

		User user = getUser(currentUser.getId());

		if (nickname == null || nickname.isEmpty()) {
			all = userRepository.findAllByIdNot(user.getId(), pageable);
		} else {
			nickname = nickname.toLowerCase();
			all = userRepository.findAllByNicknameContainingExcludeSelf(nickname, user.getId(),
				pageable);
		}
		return all.map(u -> new UserSimpleResponse(u.getUserInfo()));
	}

	@Notify
	@Transactional
	@Override
	public UserFollowNotification follow(Long toId, User user) {
		if (user.getId().equals(toId)) {
			throw CannotFollowSelfException.EXCEPTION;
		}

		User toUser = getUser(toId);
		user = getUser(user.getId());

		followRepository.findByFromUserIdAndToUserId(user.getId(), toUser.getId()).ifPresent((f) -> {
			throw AlreadyFollowingException.EXCEPTION;
		});

		Follow follow = new Follow(user, toUser);
		followRepository.save(follow);
		user.addFollowingList(follow);
		toUser.addFollowerList(follow);

		return new UserFollowNotification(new HostInfo(toUser.getId(), toUser.getNickname(), toUser.getProfileImgUrl()),
			new HostInfo(user.getId(), user.getNickname(), user.getProfileImgUrl()), NotificationType.FOLLOW, null, user.getId());

	}

	@DeleteNotification
	@Transactional
	@Override
	public UserUnfollowDeleteNotification unfollow(Long toId, User user) {
		if (user.getId().equals(toId)) {
			throw CannotFollowSelfException.EXCEPTION;
		}
		User toUser = getUser(toId);
		user = userRepository.findById(user.getId()).orElseThrow(() -> UserNotFoundException.EXCEPTION);

		Follow follow = followRepository.findByFromUserIdAndToUserId(user.getId(), toUser.getId())
			.orElseThrow(() -> NotFollowingException.EXCEPTION);
		followRepository.delete(follow);

		user.removeFollowing(follow);
		toUser.removeFollower(follow);

		return UserUnfollowDeleteNotification.builder()
			.receiver(new HostInfo(toUser.getUserInfo()))
			.sender(new HostInfo(user.getUserInfo()))
			.targetId(follow.getId())
			.build();
	}

	@Transactional(readOnly = true)
	@Override
	public Slice<UserSimpleResponse> getFollowings(String nickname, Pageable pageable, Long userId) {
		User user = getUser(userId);
		Slice<Follow> followings = followRepository.findByFromUserIdWithUser(user.getId(),nickname, pageable);
		return followings.map(follow -> new UserSimpleResponse(follow.getToUser().getUserInfo()));

	}

	@Transactional(readOnly = true)
	@Override
	public Slice<UserSimpleResponse> getFollowers(String nickname, Pageable pageable, Long userId) {
		User user = getUser(userId);
		Slice<Follow> followers = followRepository.findByToUserIdWithUser(user.getId(), nickname, pageable);
		return followers.map(follow -> new UserSimpleResponse(follow.getFromUser().getUserInfo()));
	}

	private UserDetailResponse checkIsOwnerAndFollowing(UserDetailResponse userDetailResponse, Long findUser, User currentUser) {
		userDetailResponse.checkOwner(findUser.equals(currentUser.getId()));
		userDetailResponse.checkFollowed(followRepository.existsByFromUserIdAndToUserId(currentUser.getId(), findUser));
		return userDetailResponse;
	}

	private User getUser(Long userId) {
		return userRepository.findById(userId).orElseThrow(() -> UserNotFoundException.EXCEPTION);
	}

	private void validateDuplicatedNickname(String nickname) {
		userRepository.findByNickname(nickname)
			.ifPresent(user -> {
				throw DuplicatedNicknameException.EXCEPTION;
			});
	}
}
