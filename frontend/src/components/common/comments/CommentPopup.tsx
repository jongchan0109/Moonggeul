// src/components/common/comments/CommentPopup.tsx
import React, { useState } from "react";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";
import { useShortComments } from "../../../hooks/useShortComments";
import "./CommentPopup.css";

type CommentPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  essayId: number;
};

const CommentPopup: React.FC<CommentPopupProps> = ({
  isOpen,
  onClose,
  essayId,
}) => {
  const { comments, loading, error, loadComments, postComment, hasMore } =
    useShortComments(essayId);
  const [newComment, setNewComment] = useState("");

  if (!isOpen) return null;

  const handlePostComment = () => {
    if (newComment.trim() !== "") {
      postComment(newComment.trim());
      setNewComment("");
    }
  };

  return (
    <div
      className="comment-popup-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="comment-popup-content">
        <div className="comment-popup-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <h2 className="comment-popup-header">댓글</h2>
            <button
              onClick={onClose}
              style={{
                background: "none", // 배경색 제거
                border: "none",
                cursor: "pointer",
                color: "#333",
                fontSize: "16px",
              }}
            >
              닫기
            </button>
          </div>
          <div className="comment-popup-list">
            <CommentList
              comments={comments} // 이제 ShortCommentItem[] 타입과 일치
              loadMore={loadComments} // loadComments 함수 전달
              hasMore={hasMore}
              loading={loading}
              error={error}
            />
          </div>
          <div className="comment-popup-input">
            <CommentInput
              label="댓글 입력"
              value={newComment}
              onChange={(value: string) => setNewComment(value)}
              onSubmit={handlePostComment}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentPopup;
