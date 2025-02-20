import { useState } from "react";
import axios from "axios";

interface HostInfo {
  userId: number;
  userNickname: string;
  profileImgUrl?: string | null;
}

export interface ShortCommentItem {
  commentId: number;
  content: string;
  hostInfo: HostInfo;
  createdAt: string;
  lastModifiedAt: string;
  owner: boolean;
}

export function useShortComments(shortEssayId: number) {
  const [comments, setComments] = useState<ShortCommentItem[]>([]);
  const [page, setPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const pageSize = 10;

  // 댓글 목록 불러오기 (추가 로드)
  const loadComments = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    setError(null);
    try {
      const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/${shortEssayId}/comments`;
      const resp = await axios.get(url, {
        params: { page, size: pageSize },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      if (resp.status === 200 && resp.data.success) {
        const data = resp.data.data.content as ShortCommentItem[];
        setComments((prev) => [...prev, ...data]);
        if (data.length < pageSize) {
          setHasMore(false);
        } else {
          setPage((prev) => prev + 1);
        }
      }
    } catch (err) {
      console.error("댓글 불러오기 실패:", err);
      setError("댓글 불러오기 실패");
    } finally {
      setLoading(false);
    }
  };

  // 댓글 작성
  const postComment = async (content: string) => {
    try {
      const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/${shortEssayId}/comments`;
      await axios.post(
        url,
        { content },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      // 댓글 작성 후 목록 리셋 & 재로딩
      setComments([]);
      setPage(0);
      setHasMore(true);
      await loadComments();
    } catch (err) {
      console.error("댓글 작성 실패:", err);
      setError("댓글 작성 실패");
    }
  };

  // 댓글 삭제
  const deleteComment = async (commentId: number) => {
    try {
      const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/${shortEssayId}/comments/${commentId}`;
      await axios.delete(url, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      // 삭제 성공 시 해당 댓글을 상태에서 제거
      setComments((prev) =>
        prev.filter((comment) => comment.commentId !== commentId)
      );
    } catch (err) {
      console.error("댓글 삭제 실패:", err);
      setError("댓글 삭제 실패");
    }
  };

  return {
    comments,
    loading,
    error,
    hasMore,
    loadComments,
    postComment,
    deleteComment,
  };
}
