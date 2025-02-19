// Comment.js
import React from "react";

// 작성 시간을 받아 "n초 전", "n분 전", "n시간 전" 등으로 변환해 주는 함수
// 작성 시간을 받아 "n초 전", "n분 전", "n시간 전" 등으로 변환해 주는 함수
function getTimeAgo(createdAt) {
  const now = new Date();
  const createdDate = new Date(createdAt);

  // UTC 시간을 로컬 시간대로 변환
  const localCreatedDate = new Date(
    createdDate.getTime() - createdDate.getTimezoneOffset() * 60000
  );

  const diffMs = now - localCreatedDate;
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) {
    return `${diffSec}초 전`;
  }

  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return `${diffMin}분 전`;
  }

  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) {
    return `${diffHour}시간 전`;
  }

  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) {
    return `${diffDay}일 전`;
  }

  // 7일 이상이면 날짜 포맷으로 표시
  return localCreatedDate.toLocaleDateString();
}

const Comment = ({
  userName = "필명",
  text = "댓글 내용입니다.",

  createdAt, // 작성 시간
  userImgUrl, // 프로필 이미지 경로
  width = "100%", // 상위에서 조정할 수 있는 너비
}) => {
  const timeAgo = getTimeAgo(createdAt);

  return (
    <div style={{ width, boxSizing: "border-box", marginBottom: "12px" }}>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        {/* 아바타 영역 */}
        <div
          style={{
            width: "40px",
            height: "40px",
            marginRight: "10px",
          }}
        >
          {userImgUrl ? (
            <img
              src={userImgUrl}
              alt="userImgUrl"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
          ) : (
            // 이미지가 없을 경우 대체 배경
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                backgroundColor: "#ccc",
              }}
            />
          )}
        </div>

        {/* 닉네임, 시간, 댓글 내용 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* 닉네임과 시간 */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "4px",
            }}
          >
            <span
              style={{
                fontSize: "13px",
                fontWeight: "bold",
                marginRight: "10px",
              }}
            >
              {userName}
            </span>
            <span style={{ fontSize: "12px", color: "#999" }}>{timeAgo}</span>
          </div>

          {/* 댓글 본문 */}
          <div
            style={{
              fontSize: "13px",
              lineHeight: 1.4,
              wordBreak: "break-all", // 긴 단어를 줄바꿈
              paddingBottom: 10,
              minHeight: "30px",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
            }}
          >
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
