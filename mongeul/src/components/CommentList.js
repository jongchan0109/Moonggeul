import React from "react";
import Comment from "./Comment";
import userImg from "../assets/userimg.jpg";

// 화살표 함수
const CommentList = ({
  label = "댓글 목록", // 제목
  labelFontSize = "14px", // 라벨 폰트 크기
  width = "100%", // 너비 (기본 100%)
}) => {
  const comments = [
    {
      id: 1,
      userName: "qweqweqweqweqweqwe", // 닉네임 15글자 이하 제한한
      text: "예상 외로 잘해서 더 웃기네 ㅋㅋㅋㅋㅋㅋㅋㅋ",
      createdAt: "2025-02-03T14:00:00",
      userImgUrl: userImg,
    },
    {
      id: 2,
      userName: "정다인",
      text: "보통은 아~프라다구아~프라다구아~프라다구아~프라다구아~프라다구나 달러...보라다구나 달러...보통은 아~통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...보통은 아~프라다구나 달러...",
      createdAt: "2025-02-01T09:00:00",
    },
  ];

  return (
    <div
      style={{
        width,
        padding: "16px", // 댓글리스트 패딩
        border: "1px solid #eee", // 댓글리스트 테두리 색상
        boxSizing: "border-box", //  패딩과 보더가 포함되어 width, height 계산
      }}
    >
      {/* 레이블 영역 */}
      {label && (
        <h2 style={{ marginTop: 0, fontSize: labelFontSize }}>{label}</h2>
      )}

      {/* 댓글 리스트 영역 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px", // 댓글들끼리만 간격
          marginTop: "20px", // 레이블과 댓글 리스트 간 약간의 여백
        }}
      >
        {comments.map((c) => (
          <Comment
            key={c.id}
            userName={c.userName}
            text={c.text}
            createdAt={c.createdAt}
            userImgUrl={c.userImgUrl}
            width="100%"
          />
        ))}
      </div>
    </div>
  );
};

export default CommentList;
