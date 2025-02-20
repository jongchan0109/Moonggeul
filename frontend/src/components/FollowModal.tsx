import React from "react";
import { useNavigate } from "react-router-dom"; // 페이지 이동을 위한 hook
import "../styles/FollowModal.css";
import defaultProfile from "../assets/default-profile.png";
import { FollowUser } from "../pages/MyPage";

interface FollowModalProps {
  title: string;
  list: FollowUser[];
  onClose: () => void;
  onLoadMore: () => void;
  hasMore: boolean;
}

const FollowModal: React.FC<FollowModalProps> = ({
  title,
  list,
  onClose,
  onLoadMore,
  hasMore,
}) => {
  const navigate = useNavigate();

  // 모달 바깥(오버레이)을 클릭하면 모달을 닫기 위한 함수
  const handleOverlayClick = () => {
    onClose();
  };

  // 모달 컨텐츠 클릭 시 이벤트 전파를 막아 모달이 닫히지 않도록 함
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // 프로필 클릭 시 해당 사용자의 페이지로 이동하는 함수
  // userId를 받아 페이지 이동 후 모달을 닫습니다.
  const handleProfileClick = (userId: number) => {
    onClose();
    navigate(`/other-user/${userId}`);
  };

  // 스크롤이 바닥에 가까워지면 onLoadMore 콜백을 호출해 추가 데이터를 불러옵니다.
  const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const target = e.currentTarget;
    if (target.scrollHeight - target.scrollTop - target.clientHeight < 50) {
      if (hasMore) {
        onLoadMore();
      }
    }
  };

  return (
    <div className="follow-modal-overlay" onClick={handleOverlayClick}>
      <div className="follow-modal-content" onClick={handleContentClick}>
        <div className="follow-modal-header">
          <h2>{title}</h2>
          <button className="follow-modal-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <ul className="follow-modal-list" onScroll={handleScroll}>
          {list.map((user, index) => (
            // 리스트 항목을 클릭하면 해당 프로필을 눌렀음을 감지해 handleProfileClick 함수 호출
            <li
              key={user.userId}
              className={`follow-modal-item ${
                index === list.length - 1 ? "last-item" : ""
              }`}
              onClick={() => handleProfileClick(user.userId)}
            >
              <div className="follow-modal-user-info">
                <img
                  src={user.profileImgUrl || defaultProfile}
                  alt={user.nickname}
                  className="follow-modal-profile-img"
                />
                <div className="follow-modal-user-details">
                  <span className="follow-modal-nickname">{user.nickname}</span>
                  {user.biography && (
                    <span className="follow-modal-bio">{user.biography}</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FollowModal;
