// src/hooks/useLongComments.ts
import { useState, useEffect, useCallback } from "react";

interface HostInfo {
  userId: number;
  userNickname: string;
  profileImgUrl: string | null;
}

export interface APICommentItem {
  essayCommentId: number;
  content: string;
  hostInfo: HostInfo;
  createdAt: string;
  lastModifiedAt: string;
  ihost: boolean;
}

export const useComments = (essayId: number) => {
  const pageSize = 15; // 한 번에 불러올 댓글 수
  const [comments, setComments] = useState<APICommentItem[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [initialLoad, setInitialLoad] = useState(true); // 초기 로딩 상태 추가

  const loadMoreComments = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://i12b206.p.ssafy.io/api/v1/essays/comment/${essayId}?page=${page}&size=${pageSize}`,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      const newComments: APICommentItem[] = data.data.content;
      setComments((prev) => [...prev, ...newComments]);
      console.log("call");

      if (newComments.length < pageSize) {
        setHasMore(false);
      } else {
        setPage((prev) => prev + 1);
      }
      setInitialLoad(false); // 초기 로딩 완료
    } catch (err) {
      setError("댓글을 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }, [essayId, page, pageSize, hasMore, loading]);

  // 초기 로딩을 위한 useEffect
  useEffect(() => {
    if (initialLoad) {
      loadMoreComments();
    }
  }, [loadMoreComments, initialLoad]);

  const postComment = async (content: string) => {
    try {
      const response = await fetch(
        `https://i12b206.p.ssafy.io/api/v1/essays/comment/${essayId}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          body: JSON.stringify({ content }),
        }
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      // 댓글 작성 후 전체를 초기화하고 새로 불러옴
      setComments([]);
      setPage(0);
      setHasMore(true);
      setInitialLoad(true); // 댓글 작성 후 다시 초기 로딩
    } catch (err) {
      console.error("댓글 작성 실패:", err);
    }
  };

  return {
    comments,
    loading,
    error,
    loadMore: loadMoreComments,
    postComment,
    hasMore,
  };
};
