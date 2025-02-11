import React from "react";
import IconLabel from "../IconLabel";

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

const ShortEssayAction = ({ likeCount, commentCount, createdAt }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center", //  요소 높이 맞추기
        justifyContent: "space-between",
        padding: "10px 0",
        fontSize: "14px",
        color: "gray",
        width: "100%", //  부모 컨테이너의 전체 너비 사용
        minHeight: "30px", //  최소 높이 설정
      }}
    >
      <IconLabel
        icon="♡"
        activeIcon="❤️"
        label={likeCount}
        iconSize="14px"
        fontSize="12px"
      />
      <IconLabel
        icon="💬"
        label={commentCount}
        iconSize="14px"
        fontSize="12px"
      />
      <IconLabel
        icon="⏳"
        label={formatTimeAgo(createdAt)}
        iconSize="14px"
        fontSize="12px"
      />
    </div>
  );
};

export default ShortEssayAction;
