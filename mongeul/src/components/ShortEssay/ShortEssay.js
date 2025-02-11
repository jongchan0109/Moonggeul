import React from "react";
import ShortEssayHeader from "./ShortEssayHeader";
import ShortEssayContent from "./ShortEssayContent";
import ShortEssayAction from "./ShortEssayAction";

const ShortEssay = ({ post, width = "400px", height = "550px" }) => {
  return (
    <div
      style={{
        borderRadius: "10px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        padding: "20px",
        backgroundColor: "white",
        width: width,
        height: height,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      {/* 헤더 */}
      <ShortEssayHeader hostInfo={post.hostInfo} />

      {/* 콘텐츠 (키워드 + 이미지) */}
      <div style={{ flexGrow: 1, width: "100%" }}>
        <ShortEssayContent
          imgUrl={post.imgUrl}
          keywords={post.keywords}
          content={post.content}
        />
      </div>

      {/* 액션 (좋아요 + 댓글 + 시간)*/}
      {/* 하단 고정 : marginTop: "auto"*/}
      <div style={{ width: "100%", marginTop: "auto" }}>
        <ShortEssayAction
          likeCount={post.likeCount}
          commentCount={post.commentCount}
          createdAt={post.createdAt}
        />
      </div>
    </div>
  );
};

export default ShortEssay;
