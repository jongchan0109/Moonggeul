import React from "react";
import ShortEssayHeader from "./ShortEssayHeader";
import ShortEssayContent from "./ShortEssayContent";
import ShortEssayAction from "./ShortEssayAction";

interface ShortEssayProps {
  post: any;
  width?: string;
  height?: string;
  hideAction?: boolean; // 좋아요/댓글 액션 숨김 여부
  hideHeader?: boolean; // 헤더 숨김 여부
}

const ShortEssay: React.FC<ShortEssayProps> = ({
  post,
  width = "400px",
  height = "550px",
  hideAction = false,
  hideHeader = false,
}) => {
  return (
    <div
      style={{
        borderRadius: "10px",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        padding: "20px",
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
      {/* 헤더: hideHeader가 false일 때만 렌더링 */}
      {!hideHeader && <ShortEssayHeader hostInfo={post.hostInfo} />}

      {/* 콘텐츠 (키워드, 이미지 등) */}
      <div style={{ flexGrow: 1, width: "100%" }}>
        <ShortEssayContent
          imgUrl={post.imgUrl}
          keywords={post.keywords}
          content={post.content}
          currentKeywords={post.currentKeywords}
        />
      </div>

      {/* 액션 (좋아요, 댓글 등): hideAction이 false일 때만 렌더링 */}
      {!hideAction && (
        <div style={{ width: "100%", marginTop: "auto" }}>
          <ShortEssayAction
            shortEssayId={post.shortEssayId}
            initialLikeCount={post.likeCount}
            isLiked={post.isLiked}
            commentCount={post.commentCount}
            createdAt={post.createdAt}
          />
        </div>
      )}
    </div>
  );
};

export default ShortEssay;
