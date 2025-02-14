import React, { useState } from "react";
import IconLabel from "../IconLabel";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import axios from "axios";
import "../../styles/ShortEssay/ShortEssayAction.css"; // CSS 파일 위치 변경

// 시간 변환 함수 (몇 분 전, 몇 시간 전 등으로 변환)
const formatTimeAgo = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000 / 60); // 분 단위

  if (diff < 1) return "방금 전";
  if (diff < 60) return `${diff}분 전`;
  const hours = Math.floor(diff / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
};

const ShortEssayAction = ({
  shortEssayId,
  initialLikeCount,
  commentCount,
  createdAt,
  liked,
}) => {
  // 좋아요 개수 상태 관리
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  // 좋아요 여부 상태 관리
  const [isLiked, setIsLiked] = useState(liked);

  // 좋아요 및 좋아요 취소 핸들러
  const handleLikeToggle = async () => {
    try {
      if (isLiked) {
        // 좋아요 취소 요청 (DELETE)
        await axios.delete(
          `https://i12b206.p.ssafy.io/api/v1/short-essays/${shortEssayId}/like`,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
      } else {
        // 좋아요 추가 요청 (POST)
        await axios.post(
          `https://i12b206.p.ssafy.io/api/v1/short-essays/${shortEssayId}/like`,
          {},
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
      }
      setLikeCount((prev) => (isLiked ? prev - 1 : prev + 1));
      setIsLiked((prev) => !prev);
    } catch (error) {
      console.error("좋아요 요청 실패:", error);

      // 요청 실패 시 상태를 원래대로 복구
      setIsLiked((prev) => !prev);
      setLikeCount((prev) => (isLiked ? prev + 1 : prev - 1));
    }
  };

  return (
    <div className="short-essay-action">
      {/* 좋아요 버튼 */}
      <button className="short-essay-icon" onClick={handleLikeToggle}>
        <FavoriteIcon
          className={`like-icon ${isLiked ? "liked" : ""}`}
          fontSize="small"
        />
        <span className="icon-text">{likeCount}</span>
      </button>

      {/* 댓글 아이콘 및 개수 */}
      <div className="short-essay-icon">
        <ChatBubbleOutlineIcon fontSize="small" />
        <span className="icon-text">{commentCount}</span>
      </div>

      {/* 작성 시간 표시 */}
      <div className="short-essay-time">
        <HourglassEmptyIcon fontSize="small" />
        <span>{formatTimeAgo(createdAt)}</span>
      </div>
    </div>
  );
};

export default ShortEssayAction;
