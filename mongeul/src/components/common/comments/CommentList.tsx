// src/components/common/comments/CommentList.tsx
import React, { useRef, useCallback, useEffect, useState } from "react";
// 기존 import { APICommentItem } from "../../../hooks/useLongComments";
// 대신 useShortComments에서 내보내는 타입 사용:
import { ShortCommentItem } from "../../../hooks/useShortComments";

interface CommentListProps {
  comments: ShortCommentItem[]; // 변경: ShortCommentItem[]로 사용
  loadMore: () => void;
  hasMore: boolean;
  loading: boolean;
  error: string | null;
}

const CommentList: React.FC<CommentListProps> = ({
  comments,
  loadMore,
  hasMore,
  loading,
  error,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState<number>(0);

  const handleScroll = useCallback(() => {
    if (!scrollRef.current || loading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (scrollHeight - scrollTop <= clientHeight + 50) {
      loadMore();
    }
  }, [loadMore, loading, hasMore]);

  const updateHeight = useCallback(() => {
    if (scrollRef.current) {
      const windowHeight = window.innerHeight;
      const offsetTop = scrollRef.current.getBoundingClientRect().top;
      const calculatedHeight = windowHeight - offsetTop - 100;
      setListHeight(Math.max(calculatedHeight, 300));
    }
  }, []);

  useEffect(() => {
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, [updateHeight]);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      style={{
        height: `${listHeight}px`,
        overflowY: "auto",
        padding: "10px",
        border: "1px solid #eee",
        boxSizing: "border-box",
      }}
    >
      {comments.length === 0 && !loading ? (
        <div>댓글이 없습니다.</div>
      ) : (
        comments.map((comment) => (
          <div key={comment.commentId}>
            {/* 여기서는 간단하게 댓글 작성자와 내용만 표시합니다.
                필요에 따라 Comment 컴포넌트를 사용하세요. */}
            <strong>{comment.hostInfo.userNickname}</strong>
            <p style={{ margin: 0 }}>{comment.content}</p>
          </div>
        ))
      )}
      {loading && <p>로딩 중...</p>}
      {!hasMore && comments.length !== 0 && <p>더 이상 댓글이 없습니다.</p>}
    </div>
  );
};

export default CommentList;
