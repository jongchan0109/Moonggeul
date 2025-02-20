// src/components/common/comments/Comment.js
import React from "react";

// 작성 시간을 포맷팅하는 함수
function getTimeAgo(createdAt) {
  const now = new Date();
  const createdDate = new Date(createdAt);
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
  return localCreatedDate.toLocaleDateString();
}

const Comment = ({
  commentId,
  content,
  userName = "필명",
  createdAt,
  userImgUrl,
  width = "100%",
  owner,
  onDelete, // 삭제 핸들러
}) => {
  const timeAgo = getTimeAgo(createdAt);

  return (
    <div style={{ width, boxSizing: "border-box", marginBottom: "12px" }}>
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        {/* 아바타 영역 */}
        <div style={{ width: "40px", height: "40px", marginRight: "10px" }}>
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

          <div
            style={{
              fontSize: "13px",
              lineHeight: 1.4,
              wordBreak: "break-all",
              paddingBottom: 10,
              minHeight: "30px",
              textAlign: "left",
              display: "flex",
              alignItems: "center",
            }}
          >
            {content}
            {/* 삭제 버튼: 댓글 작성자인 경우만 표시 */}
            {owner && onDelete && (
              <button
                onClick={() => onDelete(commentId)}
                style={{
                  marginLeft: "10px",
                  padding: "2px 6px",
                  background: "none", // 배경색 제거
                  border: "none", // 테두리 제거
                  color: "red",
                  cursor: "pointer",
                  fontSize: "12px",
                  width: "22%",
                }}
              >
                삭제
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
