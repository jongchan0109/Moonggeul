import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import defaultProfile from "../assets/default-profile.png";
import "../styles/EditModal.css";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

interface EditModalProps {
  userProfile: {
    nickname: string;
    profileImgUrl: string | null;
    biography: string | null;
  } | null;
  onClose: () => void;
  onUpdate: (updatedData: any) => void;
}

const EditModal: React.FC<EditModalProps> = ({
  userProfile,
  onClose,
  onUpdate,
}) => {
  const [nickname, setNickname] = useState(userProfile?.nickname || "");
  const [biography, setBiography] = useState(userProfile?.biography || "");
  const [profileImgUrl, setProfileImgUrl] = useState(
    userProfile?.profileImgUrl || null
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const navigate = useNavigate();

  // 이미지 업로드 핸들러
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
      if (!allowedTypes.includes(file.type)) {
        alert("JPG, JPEG, PNG, GIF 파일만 업로드 가능합니다.");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        alert("파일 크기는 10MB를 초과할 수 없습니다.");
        return;
      }
      const formData = new FormData();
      formData.append("file", file);
      try {
        const response = await axios.post(
          "https://i12b206.p.ssafy.io/api/v1/images/upload",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );
        setProfileImgUrl(response.data.data.imageUrl);
      } catch (err: any) {
        if (err.response) {
          switch (err.response.status) {
            case 400:
              alert("잘못된 파일 형식입니다.");
              break;
            case 503:
              alert("서비스에 접속할 수 없습니다.");
              break;
            default:
              alert("이미지 업로드에 실패했습니다.");
          }
        }
      }
    }
  };

  // 현재 사진 삭제
  const handleDeletePhoto = () => {
    setProfileImgUrl(null);
  };

  // 정보 수정 제출
  const handleSubmit = async () => {
    try {
      const response = await axios.patch(
        "https://i12b206.p.ssafy.io/api/v1/users",
        { nickname, biography, profileImgUrl },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      onUpdate(response.data.data);
      onClose();
    } catch (err) {
      alert("정보 수정에 실패했습니다.");
    }
  };

  // 회원 탈퇴 API 호출 후 로그인 페이지 이동
  const handleDeleteAccount = async () => {
    try {
      const access_token = localStorage.getItem("access_token");
      await axios.delete("https://i12b206.p.ssafy.io/api/v1/credentials", {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${access_token}`,
        },
      });
      localStorage.removeItem("access_token");
      navigate("/login");
    } catch (error) {
      alert("회원 탈퇴에 실패했습니다.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* 프로필 사진 영역 */}
        <h2>프로필 사진 바꾸기</h2>
        <img
          src={profileImgUrl || defaultProfile}
          alt="프로필 이미지"
          className="modal-profile-image"
        />
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          marginTop={2}
        >
          <label htmlFor="upload-photo">
            <input
              id="upload-photo"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <Chip
              label="사진 업로드"
              clickable
              color="primary"
              component="span"
            />
          </label>
          <Chip
            label="현재 사진 삭제"
            clickable
            color="error"
            onClick={handleDeletePhoto}
          />
        </Stack>

        {/* 필명 및 소개 입력 */}
        <div className="section">
          <div className="section-title">필명</div>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="input-style"
          />
        </div>
        <div className="section">
          <div className="section-title">내 소개</div>
          <textarea
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            className="input-style"
          />
        </div>

        {/* 저장/취소 버튼과 회원 탈퇴 텍스트를 한 줄에 배치 */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          marginTop={3}
        >
          <Typography
            variant="caption"
            onClick={() => setIsDeleteModalOpen(true)}
            sx={{
              cursor: "pointer",
              color: "gray",
              textDecoration: "underline",
            }}
          >
            회원 탈퇴
          </Typography>
          <Stack direction="row" spacing={2}>
            <Chip
              label="확인"
              clickable
              color="success"
              onClick={handleSubmit}
            />
            <Chip label="취소" clickable color="default" onClick={onClose} />
          </Stack>
        </Stack>
      </div>

      {/* 회원 탈퇴 확인 모달 */}
      <Dialog
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>회원 탈퇴 확인</DialogTitle>
        <DialogContent>정말로 회원 탈퇴하시겠습니까?</DialogContent>
        <DialogActions sx={{ justifyContent: "space-between" }}>
          <Typography variant="body2" sx={{ color: "gray", ml: 2 }}>
            회원 탈퇴
          </Typography>
          <Box>
            <Button
              onClick={() => setIsDeleteModalOpen(false)}
              sx={{ color: "#268bd2" }}
            >
              아니요
            </Button>
            <Button
              onClick={handleDeleteAccount}
              sx={{ color: "#d33682" }}
              autoFocus
            >
              네!
            </Button>
          </Box>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default EditModal;
