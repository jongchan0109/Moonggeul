// src/components/ShortEssay/ShortEssay.tsx
import React, { useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ShortEssayHeader from "./ShortEssayHeader";
import ShortEssayContent from "./ShortEssayContent";
import ShortEssayAction from "./ShortEssayAction";
import ShortCommentBox from "./ShortCommentBox"; // 댓글창 컴포넌트

interface ShortEssayProps {
  post: any;
  width?: string;
  height?: string;
  hideAction?: boolean; // 좋아요/댓글 액션 숨김 여부
  hideHeader?: boolean; // 헤더 숨김 여부
  onDeleteSuccess?: (shortEssayId: number) => void; // 삭제 후 부모에 알리는 콜백 (선택사항)
}

const ShortEssay: React.FC<ShortEssayProps> = ({
  post,
  width = "400px",
  height = "550px",
  hideAction = false,
  hideHeader = false,
  onDeleteSuccess,
}) => {
  // 댓글창 표시 상태 및 로컬 댓글 개수 관리
  const [showComments, setShowComments] = useState<boolean>(false);
  const [localCommentCount, setLocalCommentCount] = useState<number>(
    post.commentCount
  );

  // 삭제 모달 상태 관리
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [isDeleted, setIsDeleted] = useState<boolean>(false);

  // 댓글 개수를 API로 재조회하는 함수 (댓글창 닫힐 때 호출)
  const updateCommentCount = async () => {
    try {
      const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/${post.shortEssayId}/comments`;
      const response = await axios.get(url, {
        params: { page: 0 },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      if (response.status === 200 && response.data.success) {
        const data = response.data.data;
        setLocalCommentCount(data.numberOfElements);
      }
    } catch (error) {
      console.error("댓글 수 업데이트 실패:", error);
    }
  };

  // 단필 삭제 API 호출 함수
  const handleDeleteConfirmed = async () => {
    setDeleting(true);
    try {
      const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/${post.shortEssayId}`;
      await axios.delete(url, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });
      setIsDeleted(true);
      if (onDeleteSuccess) {
        onDeleteSuccess(post.shortEssayId);
      } else {
        window.location.reload();
      }
    } catch (error) {
      console.error("단필 삭제 실패:", error);
    } finally {
      setDeleting(false);
      setDeleteModalOpen(false);
    }
  };

  // 삭제 모달 열기
  const handleDelete = () => {
    setDeleteModalOpen(true);
  };

  if (isDeleted) return null;

  return (
    <div
      style={{
        position: "relative", // 댓글창 및 삭제 버튼 absolute 배치를 위해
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
      {/* 삭제 버튼: 본인이 작성한 단필일 경우 */}
      {post.isOwner && (
        <IconButton
          onClick={handleDelete}
          disabled={deleting}
          sx={{
            position: "absolute",
            top: "8px",
            right: "8px",
            p: 0.5,
            color: "#d33682",
            "&:hover": { backgroundColor: "rgba(211,54,130,0.1)" },
          }}
          size="small"
          aria-label="delete"
        >
          <CloseIcon fontSize="inherit" />
        </IconButton>
      )}

      {/* 헤더 영역 */}
      {!hideHeader && <ShortEssayHeader hostInfo={post.hostInfo} />}

      {/* 콘텐츠 영역 */}
      <div style={{ flexGrow: 1, width: "100%" }}>
        <ShortEssayContent
          imgUrl={post.imgUrl}
          keywords={post.keywords}
          content={post.content}
          currentKeywords={post.currentKeywords}
        />
      </div>

      {/* 액션 영역 */}
      {!hideAction && (
        <div style={{ width: "100%", marginTop: "auto" }}>
          <ShortEssayAction
            shortEssayId={post.shortEssayId}
            initialLikeCount={post.likeCount}
            isLiked={post.isLiked}
            commentCount={localCommentCount}
            createdAt={post.createdAt}
            onCommentClick={() => setShowComments(true)}
          />
        </div>
      )}

      {/* 댓글창 오버레이 */}
      {showComments && (
        <ShortCommentBox
          shortEssayId={post.shortEssayId}
          onClose={async () => {
            setShowComments(false);
            await updateCommentCount();
          }}
        />
      )}

      {/* 삭제 확인 모달 */}
      <Dialog
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        PaperProps={{
          sx: {
            background: "#fdf6e3", // 감성적인 소프트 베이지 배경
            borderRadius: "12px",
            p: 2,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>단필 삭제</DialogTitle>
        <DialogContent>정말로 이 단필을 삭제하시겠습니까? </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteModalOpen(false)}
            sx={{ color: "#268bd2" }}
          >
            아니요
          </Button>
          <Button
            onClick={handleDeleteConfirmed}
            sx={{ color: "#d33682" }}
            autoFocus
          >
            네
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ShortEssay;
