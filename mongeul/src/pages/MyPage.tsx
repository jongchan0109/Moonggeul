import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/MyPage.css";
import defaultProfile from "../assets/default-profile.png"; // 기본 프로필 이미지
import EditModal from "./EditModal"; // 수정 모달 컴포넌트 추가
import Loading from "../components/Loading"; // 로딩 컴포넌트 추가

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
  const [isLoading, setIsLoading] = useState(true); // 로딩 상태 추가
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // 모달 상태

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
        setIsLoading(false); // 로딩 상태 종료
      }
    };

    fetchUserProfile();
  }, []);

  if (isLoading) {
    return <Loading />; // 로딩 중일 때 로딩 컴포넌트 표시
  }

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
        {/* 정보 수정 버튼 */}
        <button className="edit-button" onClick={() => setIsModalOpen(true)}>
          정보 수정
        </button>
      </div>

      {/* 수정 모달 */}
      {isModalOpen && (
        <EditModal
          userProfile={userProfile}
          onClose={() => setIsModalOpen(false)}
          onUpdate={(updatedData) => setUserProfile(updatedData)}
        />
      )}
    </div>
  );
};

export default MyPage;
