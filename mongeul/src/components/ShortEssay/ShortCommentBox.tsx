import React, { useEffect, useState, useRef } from "react";
import { useShortComments } from "../../hooks/useShortComments";
import { Box, CircularProgress } from "@mui/material";
import CommentInput from "../common/comments/CommentInput";
import Comment from "../common/comments/Comment"; // Comment 컴포넌트 import

interface ShortCommentBoxProps {
  shortEssayId: number;
  onClose: () => void; // 댓글창 닫기
}

const ShortCommentBox: React.FC<ShortCommentBoxProps> = ({
  shortEssayId,
  onClose,
}) => {
  const {
    comments,
    loading,
    error,
    hasMore,
    loadComments,
    postComment,
    deleteComment,
  } = useShortComments(shortEssayId);
  const [newComment, setNewComment] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 컴포넌트 마운트 시 첫 로딩
    loadComments();
  }, [loadComments]);

  const handlePostComment = async () => {
    if (!newComment.trim()) return;
    await postComment(newComment.trim());
    setNewComment("");
  };

  const handleScroll = () => {
    if (!containerRef.current || loading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    if (scrollHeight - scrollTop <= clientHeight + 50) {
      loadComments();
    }
  };

  return (
    <Box
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "#fff",
        borderRadius: "10px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        padding: 2,
        boxSizing: "border-box",
      }}
    >
      {/* 헤더 */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 1,
        }}
      >
        <h4>댓글</h4>
        <button
          onClick={onClose}
          style={{
            background: "none", // 배경색 제거
            border: "none",
            cursor: "pointer",
            color: "#333",
            fontSize: "14px",
          }}
        >
          닫기
        </button>
      </Box>

      {/* 댓글 목록 */}
      <Box
        ref={containerRef}
        onScroll={handleScroll}
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          padding: 1,
          marginBottom: 2,
        }}
      >
        {comments.length === 0 && !loading ? (
          <p>댓글이 없습니다.</p>
        ) : (
          comments.map((c) => (
            <Comment
              key={c.commentId}
              commentId={c.commentId}
              content={c.content}
              userName={c.hostInfo.userNickname}
              createdAt={c.createdAt}
              userImgUrl={c.hostInfo.profileImgUrl || ""}
              owner={c.owner}
              onDelete={deleteComment} // 삭제 핸들러 연결
            />
          ))
        )}
        {loading && <CircularProgress size={10} />}
        {!hasMore && comments.length > 0}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </Box>

      {/* 댓글 입력 영역 - CommentInput 컴포넌트 사용 */}
      <Box sx={{ marginTop: 1 }}>
        <CommentInput
          label=""
          value={newComment}
          onChange={(value: string) => setNewComment(value)}
          onSubmit={handlePostComment}
        />
      </Box>
    </Box>
  );
};

export default ShortCommentBox;
