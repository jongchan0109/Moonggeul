// src/pages/MyPage.tsx
import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box, Button, CircularProgress } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/MyPage.css";
import FollowModal from "../components/FollowModal";
import defaultProfile from "../assets/default-profile.png";
import EditModal from "./EditModal";
import Loading from "../components/Loading";
import MyShortEssayList from "../components/MyPage/MyShortEssayList";
import MyLongEssayList from "../components/MyPage/MyLongEssayList";
import MyNotNoveList from "../components/MyPage/MyNotNovelList";
import MyNovelList from "../components/MyPage/MyNovelList";

interface UserProfile {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
  followingCount: number;
  followerCount: number;
}

export interface FollowUser {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
}

const MyPage = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // 팔로우 모달 상태 및 데이터
  const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);
  const [followingList, setFollowingList] = useState<FollowUser[]>([]);
  const [followerList, setFollowerList] = useState<FollowUser[]>([]);
  const [modalTitle, setModalTitle] = useState("");
  const [followPage, setFollowPage] = useState<number>(0);
  const [hasMoreFollow, setHasMoreFollow] = useState<boolean>(true);
  const [currentFollowType, setCurrentFollowType] = useState<
    "following" | "follower"
  >("following");

  // 사용자 정보 로드
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(
          "https://i12b206.p.ssafy.io/api/v1/users/my",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        setUserProfile(response.data.data);
      } catch (err) {
        setError("사용자 정보를 불러오는 데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserProfile();
  }, []);

  // 중복 제거 함수
  const removeDuplicates = (array: FollowUser[]) => {
    const uniqueUsers = new Map();
    array.forEach((user) => uniqueUsers.set(user.userId, user));
    return Array.from(uniqueUsers.values());
  };

  // 팔로잉/팔로워 데이터 로드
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
        params: { page, size: 10, sortBy: "userId" },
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
      setHasMoreFollow(followData.length >= 10);
      setFollowPage(page + 1);
    } catch (error) {
      console.error(
        `${
          type === "following" ? "팔로잉" : "팔로워"
        } 정보를 불러오는 데 실패했습니다.`,
        error
      );
    }
  };

  // 팔로우 모달 열기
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

  // 추가 로드
  const handleLoadMore = async () => {
    if (hasMoreFollow && userProfile?.userId) {
      await loadFollowData(followPage, currentFollowType);
    }
  };

  const [activeTab, setActiveTab] = useState<"short" | "long" | "pen">("short");

  const handleTabChange = (
    event: React.SyntheticEvent,
    newValue: "short" | "long" | "pen"
  ) => {
    setActiveTab(newValue);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="my-page">
      <div className="user-information">
        {error && <p className="error">{error}</p>}
        <h1 className="page-title">내 페이지</h1>
        <div className="profile-container">
          <img
            src={userProfile?.profileImgUrl || defaultProfile}
            alt="프로필 이미지"
            className="profile-image"
          />
          <div className="profile-info">
            <h3 className="nickname">
              {userProfile?.nickname || "닉네임 없음"}
            </h3>
            <div className="follow-stats">
              <span
                onClick={() => openFollowModal("following")}
                style={{ cursor: "pointer" }}
              >
                팔로잉 {userProfile?.followingCount || 0}
              </span>
              <span
                onClick={() => openFollowModal("follower")}
                style={{ cursor: "pointer" }}
              >
                팔로워 {userProfile?.followerCount || 0}
              </span>
            </div>
          </div>
        </div>
        <div className="biography-section">
          <h3>소개</h3>
          <p>{userProfile?.biography || "소개가 없습니다."}</p>
        </div>
        <div className="button-container">
          <button
            className="edit-button"
            onClick={() => setIsEditModalOpen(true)}
            style={{ cursor: "pointer" }}
          >
            정보 수정
          </button>
        </div>
      </div>
      {userProfile && (
        <>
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
          <Box sx={{ mt: 3 }}>
            {activeTab === "short" && (
              <MyShortEssayList userId={userProfile.userId} />
            )}
            {activeTab === "long" && (
              <MyLongEssayList userId={userProfile.userId} />
            )}
            {activeTab === "pen" && (
              <>
                <MyNovelList userId={userProfile.userId} />
                <MyNotNoveList userId={userProfile.userId} />
              </>
            )}
          </Box>
        </>
      )}

      {isEditModalOpen && userProfile && (
        <EditModal
          userProfile={userProfile}
          onClose={() => setIsEditModalOpen(false)}
          onUpdate={(updatedData) => setUserProfile(updatedData)}
        />
      )}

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

      {/* 탭에 따라 참여하기 버튼이 다르게 보임 */}
      <div className="button-container">
        {activeTab === "short" && (
          <Link to={`/short-essay/writing`}>
            <Button
              variant="outlined"
              sx={{ mt: 2, mr: 7, fontWeight: "bold" }}
            >
              단필 참여하기 →
            </Button>
          </Link>
        )}
        {activeTab === "long" && (
          <Link to={`/long-essay/writing`}>
            <Button variant="outlined" sx={{ mt: 2, fontWeight: "bold" }}>
              장필 참여하기 →
            </Button>
          </Link>
        )}
        {activeTab === "pen" && (
          <Link to={`/novel/writing`}>
            <Button variant="outlined" sx={{ mt: 2, fontWeight: "bold" }}>
              연필 참여하기 →
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default MyPage;
