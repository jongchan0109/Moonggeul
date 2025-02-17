import React, { useState, useEffect } from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import axios from "axios";
import "../../styles/ShortEssay/ShortEssayAction.css";

interface ShortEssayActionProps {
  shortEssayId: number;
  initialLikeCount: number;
  commentCount: number;
  createdAt: string;
  isLiked: boolean; // API에서 받은 필드 이름에 맞게 수정
}

const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000 / 60);

  if (diff < 1) return "방금 전";
  if (diff < 60) return `${diff}분 전`;
  const hours = Math.floor(diff / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
};

const ShortEssayAction: React.FC<ShortEssayActionProps> = ({
  shortEssayId,
  initialLikeCount,
  commentCount,
  createdAt,
  isLiked: initialIsLiked,
}) => {
  const [likeCount, setLikeCount] = useState<number>(initialLikeCount);
  const [isLiked, setIsLiked] = useState<boolean>(initialIsLiked);
  const [loading, setLoading] = useState<boolean>(false);

  // 부모에서 받은 값이 변경되면 상태 업데이트
  useEffect(() => {
    setLikeCount(initialLikeCount);
    setIsLiked(initialIsLiked);
  }, [initialLikeCount, initialIsLiked]);

  const handleLikeToggle = async () => {
    if (loading) return;
    setLoading(true);

    const previousLiked = isLiked;
    const previousLikeCount = likeCount;

    // 낙관적 업데이트
    setIsLiked(!previousLiked);
    setLikeCount(previousLiked ? previousLikeCount - 1 : previousLikeCount + 1);

    try {
      if (!previousLiked) {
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
      } else {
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
      }
    } catch (error: any) {
      console.error("좋아요 요청 실패:", error);
      setIsLiked(previousLiked);
      setLikeCount(previousLikeCount);
    }
    setLoading(false);
  };

  return (
    <div className="short-essay-action">
      <button
        className="short-essay-icon"
        onClick={handleLikeToggle}
        disabled={loading}
      >
        {isLiked ? (
          <FavoriteIcon className="like-icon liked" fontSize="small" />
        ) : (
          <FavoriteBorderIcon className="like-icon" fontSize="small" />
        )}
        <span className="icon-text">{likeCount}</span>
      </button>
      <div className="short-essay-icon">
        <ChatBubbleOutlineIcon fontSize="small" />
        <span className="icon-text">{commentCount}</span>
      </div>
      <div className="short-essay-time">
        <HourglassEmptyIcon fontSize="small" />
        <span>{formatTimeAgo(createdAt)}</span>
      </div>
    </div>
  );
};

export default ShortEssayAction;
