import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MyPage.css";
import defaultProfile from "../assets/default-profile.png"; // 경로 수정

interface UserProfile {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
  followingCount: number;
  followerCount: number;
}

const MyPage = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(
          "http://i12b206.p.ssafy.io/api/v1/users/my",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );

        // API 응답 구조에 따라 데이터 추출
        const {
          nickname,
          profileImgUrl,
          biography,
          followingCount,
          followerCount,
        } = response.data.data;

        setUserProfile({
          userId: response.data.data.userId,
          nickname,
          profileImgUrl,
          biography,
          followingCount,
          followerCount,
        });
      } catch (err) {
        setError("사용자 정보를 불러오는 데 실패했습니다.");
      }
    };

    fetchUserProfile();
  }, []);

  return (
    <div className="my-page">
      {error && <p className="error">{error}</p>}

      <h1 className="page-title">내 페이지</h1>

      <div className="profile-container">
        <img
          src={userProfile?.profileImgUrl || defaultProfile}
          alt="프로필 이미지"
          className="profile-image"
        />

        <div className="profile-info">
          <h3 className="nickname">{userProfile?.nickname || "닉네임 없음"}</h3>
          <div className="follow-stats">
            <span>팔로잉 {userProfile?.followingCount || 0}</span>
            <span>팔로워 {userProfile?.followerCount || 0}</span>
          </div>
        </div>
      </div>

      <div className="biography-section">
        <h3>소개</h3>
        <p>{userProfile?.biography || "소개가 없습니다."}</p>
      </div>

      <div className="button-container">
        <button className="edit-button">정보 수정</button>
      </div>
    </div>
  );
};

export default MyPage;
