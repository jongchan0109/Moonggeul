import React from "react";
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
  const handleOverlayClick = () => {
    onClose();
  };

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const target = e.currentTarget;
    // 스크롤 바닥에서 50px 이내이면 추가 로딩 호출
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
            <li
              key={user.userId}
              className={`follow-modal-item ${
                index === list.length - 1 ? "last-item" : ""
              }`}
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
