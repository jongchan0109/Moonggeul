// src/components/common/comments/CommentPopup.tsx
import React, { useState } from "react";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";
import { useComments } from "../../../hooks/useLongComments";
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
  const { comments, loading, error, loadMore, postComment, hasMore } =
    useComments(essayId);
  const [newComment, setNewComment] = useState("");

  if (!isOpen) return null;

  const handlePostComment = () => {
    if (newComment.trim() !== "") {
      postComment(newComment);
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
          <h2 className="comment-popup-header">댓글</h2>
          <div className="comment-popup-list">
            <CommentList
              comments={comments}
              loadMore={loadMore}
              hasMore={hasMore}
              loading={loading}
              error={error}
            />
          </div>
          <div className="comment-popup-input">
            <CommentInput
              label="댓글 입력"
              value={newComment}
              onChange={(value) => setNewComment(value)}
              onEnter={handlePostComment}
              onClick={handlePostComment}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentPopup;
