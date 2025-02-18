import React, { useRef, useCallback, useEffect, useState } from "react";
import Comment from "./Comment";
import { APICommentItem } from "../../../hooks/useLongComments";

interface CommentListProps {
  comments: APICommentItem[];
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

  // 스크롤 이벤트 핸들러
  const handleScroll = useCallback(() => {
    if (!scrollRef.current || loading || !hasMore) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (
      scrollHeight > clientHeight &&
      scrollHeight - scrollTop <= clientHeight + 50
    ) {
      loadMore();
    }
  }, [loadMore, loading, hasMore]);

  // 창 크기 및 요소 위치에 따라 높이 계산
  const updateHeight = useCallback(() => {
    if (scrollRef.current) {
      const windowHeight = window.innerHeight; // 창 전체 높이
      const offsetTop = scrollRef.current.getBoundingClientRect().top; // 요소의 Y 좌표
      const calculatedHeight = windowHeight - offsetTop - 100; // 하단 여백(100px) 포함
      setListHeight(Math.max(calculatedHeight, 300)); // 최소 높이(300px) 보장
    }
  }, []);

  // 창 크기 변경 시 높이 업데이트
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
        height: `${listHeight}px`, // 동적 높이 적용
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
          <Comment
            key={comment.essayCommentId}
            userName={comment.hostInfo.userNickname}
            text={comment.content}
            createdAt={comment.createdAt}
            userImgUrl={comment.hostInfo.profileImgUrl || ""}
          />
        ))
      )}
      {loading && <p>로딩 중...</p>}
      {!hasMore && comments.length !== 0 && <p>더 이상 댓글이 없습니다.</p>}
    </div>
  );
};

export default CommentList;
