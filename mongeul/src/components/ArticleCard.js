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
  // 글꼴 크기 및 줄 간격을 사용하여 최소 높이 계산
  const fontSize = 13; // 제목+본문 font 크기 px
  const lineHeight = 1.4; // 글자 간격 비율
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
          fontSize: `${fontSize}px`,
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
          display: "-webkit-box", // 줄 수 제한과 함께 동작
          WebkitBoxOrient: "vertical", // -webkit-line-clamp는 수직 정렬(vertical)에서만 동작
          WebkitLineClamp: linesToShow,
          overflow: "hidden", // 글자 수 넘으면 hidden
          marginBottom: "12px",
          minHeight, // 줄 수를 유지하기 위한 최소 높이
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
