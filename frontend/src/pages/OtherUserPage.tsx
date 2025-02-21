import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../styles/MyPage.css";
import "../styles/OtherUserPage.css";
import FollowModal from "../components/FollowModal";
import defaultProfile from "../assets/default-profile.png";
import Loading from "../components/Loading";
import MyShortEssayList from "../components/MyPage/MyShortEssayList";
import MyLongEssayList from "../components/MyPage/MyLongEssayList";
import MyNotNovelList from "../components/MyPage/MyNotNovelList";
import MyNovelList from "../components/MyPage/MyNovelList";

// 타 회원의 프로필 정보 인터페이스
interface UserProfile {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
  followingCount: number;
  followerCount: number;
  role: string;
  isOwner: boolean; // 타 회원 페이지에서는 항상 false (본인 정보가 아님)
  isFollowed: boolean; // 현재 로그인 사용자가 이 사용자를 팔로우했는지 여부
}

export interface FollowUser {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
}

const OtherUserPage = () => {
  // URL 파라미터에서 타 회원의 userId를 문자열로 받음
  const { userId } = useParams<{ userId: string }>();

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 팔로잉/팔로워 모달 관련 상태
  const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);
  const [followingList, setFollowingList] = useState<FollowUser[]>([]);
  const [followerList, setFollowerList] = useState<FollowUser[]>([]);
  const [modalTitle, setModalTitle] = useState("");
  const [followPage, setFollowPage] = useState<number>(0);
  const [hasMoreFollow, setHasMoreFollow] = useState<boolean>(true);
  const [currentFollowType, setCurrentFollowType] = useState<
    "following" | "follower"
  >("following");

  const [activeTab, setActiveTab] = useState<"short" | "long" | "pen">("short");

  // 타 회원 정보 조회 API 호출
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!userId) return; // userId가 없으면 요청하지 않음
      try {
        // 요청 URL은 https://i12b206.p.ssafy.io/api/v1/users/{userId}
        const response = await axios.get(
          `https://i12b206.p.ssafy.io/api/v1/users/${userId}`,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        // 응답 데이터에서 타 회원 프로필 정보 설정
        setUserProfile(response.data.data);
      } catch (err) {
        setError("타 사용자 정보를 불러오는 데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserProfile();
  }, [userId]);

  // 중복 제거 함수 (userId 기준)
  const removeDuplicates = (array: FollowUser[]) => {
    const uniqueUsers = new Map<number, FollowUser>();
    array.forEach((user) => uniqueUsers.set(user.userId, user));
    return Array.from(uniqueUsers.values());
  };

  // 팔로잉/팔로워 데이터 로드 함수 (무한 스크롤 적용)
  const loadFollowData = async (
    page: number,
    type: "following" | "follower"
  ) => {
    if (!userProfile?.userId) return;
    try {
      const endpoint =
        type === "following"
          ? `https://i12b206.p.ssafy.io/api/v1/users/${userProfile.userId}/following`
          : `https://i12b206.p.ssafy.io/api/v1/users/${userProfile.userId}/follower`;
      const response = await axios.get(endpoint, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        params: {
          page,
          size: 10,
        },
      });
      const followData = response.data.data.content.map((item: any) => ({
        userId: item.userId,
        nickname: item.nickname,
        profileImgUrl: item.profileImgUrl || null,
        biography: item.biography || null,
      }));
      if (type === "following") {
        setFollowingList((prev) => removeDuplicates([...prev, ...followData]));
      } else {
        setFollowerList((prev) => removeDuplicates([...prev, ...followData]));
      }
      if (followData.length < 10) {
        setHasMoreFollow(false);
      } else {
        setHasMoreFollow(true);
      }
      setFollowPage(page + 1);
    } catch (err) {
      console.error(`${type} 정보를 불러오는 데 실패했습니다.`, err);
    }
  };

  // 모달 열기: 해당 타입 데이터 초기화 후 로드
  const openFollowModal = (type: "following" | "follower") => {
    setCurrentFollowType(type);
    setFollowPage(0);
    setHasMoreFollow(true);
    setModalTitle(type === "following" ? "팔로잉 목록" : "팔로워 목록");
    if (type === "following") {
      setFollowingList([]);
    } else {
      setFollowerList([]);
    }
    loadFollowData(0, type);
    setIsFollowModalOpen(true);
  };

  // 추가 로드 함수 (무한 스크롤)
  const handleLoadMore = async () => {
    if (hasMoreFollow && userProfile?.userId) {
      await loadFollowData(followPage, currentFollowType);
    }
  };

  const handleTabChange = (
    event: React.SyntheticEvent,
    newValue: "short" | "long" | "pen"
  ) => {
    setActiveTab(newValue);
  };

  // 팔로우/언팔로우 API 연결 함수
  const handleFollowToggle = async () => {
    if (!userProfile) return;
    try {
      if (!userProfile.isFollowed) {
        // 팔로우 API 호출 (POST)
        // 요청 URL: https://i12b206.p.ssafy.io/api/v1/users/{toId}/follow
        await axios.post(
          `https://i12b206.p.ssafy.io/api/v1/users/${userProfile.userId}/follow`,
          null, // 요청 본문 없음
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        // API 호출 성공 시 팔로우 상태 업데이트 및 팔로워 수 1 증가
        setUserProfile({
          ...userProfile,
          isFollowed: true,
          followerCount: userProfile.followerCount + 1,
        });
      } else {
        // 언팔로우 API 호출 (DELETE)
        // 요청 URL: https://i12b206.p.ssafy.io/api/v1/users/{toId}/follow
        await axios.delete(
          `https://i12b206.p.ssafy.io/api/v1/users/${userProfile.userId}/follow`,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        // API 호출 성공 시 팔로우 상태 업데이트 및 팔로워 수 1 감소
        setUserProfile({
          ...userProfile,
          isFollowed: false,
          followerCount: userProfile.followerCount - 1,
        });
      }
    } catch (err) {
      console.error("팔로우 상태 변경 실패", err);
    }
  };

  if (isLoading) return <Loading />;
  if (!userProfile || error)
    return (
      <p className="error">{error || "사용자 정보를 불러올 수 없습니다."}</p>
    );

  return (
    <div className="my-page">
      {/* MyPage와 동일한 레이아웃 적용 */}
      <div className="user-information">
        <h1 className="page-title">{userProfile.nickname}님의 페이지</h1>
        <div className="profile-container">
          <img
            src={userProfile.profileImgUrl || defaultProfile}
            alt="프로필 이미지"
            className="profile-image"
          />
          <div className="profile-info">
            <div className="nickname-container">
              <h3 className="nickname">{userProfile.nickname}</h3>
              {/* 본인 페이지가 아니라면 팔로우/언팔로우 버튼 표시 */}
              {!userProfile.isOwner && (
                <button
                  className={`follow-btn ${
                    userProfile.isFollowed ? "following" : "not-following"
                  }`}
                  onClick={handleFollowToggle}
                >
                  {userProfile.isFollowed ? "언팔로우" : "팔로우"}
                </button>
              )}
            </div>
            <div className="follow-stats">
              <span onClick={() => openFollowModal("following")}>
                팔로잉 {userProfile.followingCount}
              </span>
              <span onClick={() => openFollowModal("follower")}>
                팔로워 {userProfile.followerCount}
              </span>
            </div>
          </div>
        </div>
        <div className="biography-section">
          <h3>소개</h3>
          <p>{userProfile.biography || "소개가 없습니다."}</p>
        </div>
      </div>
      {/* 에세이 탭 */}
      <Box sx={{ mt: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          textColor="inherit"
          indicatorColor="primary"
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Tab label="단필" value="short" />
          <Tab label="장필" value="long" />
          <Tab label="연필" value="pen" />
        </Tabs>
      </Box>
      {/* 에세이 리스트 */}
      <Box sx={{ mt: 3 }}>
        {activeTab === "short" && (
          <MyShortEssayList userId={parseInt(userId!)} />
        )}
        {activeTab === "long" && <MyLongEssayList userId={parseInt(userId!)} />}
        {activeTab === "pen" && (
          <>
            <MyNovelList userId={parseInt(userId!)} />
            <MyNotNovelList userId={parseInt(userId!)} />
          </>
        )}
      </Box>
      {/* 팔로잉/팔로워 모달 */}
      {isFollowModalOpen && (
        <FollowModal
          title={modalTitle}
          list={
            currentFollowType === "following" ? followingList : followerList
          }
          onClose={() => setIsFollowModalOpen(false)}
          onLoadMore={handleLoadMore}
          hasMore={hasMoreFollow}
        />
      )}
    </div>
  );
};

export default OtherUserPage;
