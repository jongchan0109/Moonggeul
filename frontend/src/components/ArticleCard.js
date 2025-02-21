import React from "react";

const ArticleCard = ({
  title = "제목",
  content = "글의 내용 초반을 보여줄 부분입니다",
  likes,
  comments,
  keywords = "keyword1 keyword2 keyword3",

  isShow = true, // true이면 하단 정보(공감, 댓글, 키워드)를 표시
  linesToShow = 2, // 본문 최대 표시 줄 수 (넘으면 잘림)
  width = "400px",
}) => {
  const fontSize = 13; // px
  const lineHeight = 1.4; // 줄 간격 비율
  const minHeight = `${fontSize * lineHeight * linesToShow}px`; // 최소 높이 계산

  return (
    <div
      style={{
        width,
        backgroundColor: "#fff",
        border: "1px solid #e0e0e0",
        borderRadius: "5px",
        padding: "16px",
        boxSizing: "border-box",
        margin: "16px auto", // 수평 중앙 정렬
      }}
    >
      {/* 제목 영역 */}
      <h2
        style={{
          fontSize: "13px",
          margin: "0 0 12px 0",
          color: "#333",
          textAlign: "left",
        }}
      >
        {title}
      </h2>

      {/* 본문 영역 - 지정한 줄 수까지만 보이고 초과분은 잘림 */}
      <div
        style={{
          fontSize: `${fontSize}px`,
          lineHeight,
          color: "#333",
          textAlign: "left",
          minHeight, // 최소 높이 설정 (줄 수에 맞게 자동 조절)
          overflow: "hidden", // 넘치는 내용 숨김
          display: "-webkit-box",
          WebkitBoxOrient: "vertical",
          WebkitLineClamp: linesToShow, // 최대 표시 줄 수
          wordBreak: "break-word", // 긴 단어 줄바꿈
          margin: "0 0 6px 0",
        }}
      >
        {content}
      </div>

      {/* 하단 정보 영역 (isShow가 true일 때만 표시) */}
      {isShow && (
        <div
          style={{
            borderTop: "1px solid #eee", // 상단 라인
            paddingTop: "12px",
            fontSize: "12px",
            color: "#999",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <span style={{ marginRight: "10px" }}>공감 {likes}</span>
            <span>댓글 {comments}</span>
          </div>
          <div>
            <span>{keywords}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArticleCard;
