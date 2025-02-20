import React, { useState } from "react";
import axios from "axios";
import defaultProfile from "../assets/default-profile.png";
import "../styles/EditModal.css";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

interface EditModalProps {
  userProfile: {
    nickname: string;
    profileImgUrl: string | null;
    biography: string | null;
  } | null;
  onClose: () => void;
  onUpdate: (updatedData: any) => void;
}

const EditModal = ({ userProfile, onClose, onUpdate }: EditModalProps) => {
  const [nickname, setNickname] = useState(userProfile?.nickname || "");
  const [biography, setBiography] = useState(userProfile?.biography || "");
  const [profileImgUrl, setProfileImgUrl] = useState(
    userProfile?.profileImgUrl || null
  );

  // 이미지 업로드 핸들러
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // 파일 유효성 검사 (10MB, JPG/PNG/GIF)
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
          "https://i12b206.p.ssafy.io/api/v1/images/upload", // ✅ API 엔드포인트 수정
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
          }
        );

        setProfileImgUrl(response.data.data.imageUrl); // ✅ 응답 구조 반영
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

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>프로필 사진 바꾸기</h2>
        <img
          src={profileImgUrl || defaultProfile}
          alt="프로필 이미지"
          className="modal-profile-image"
        />

        {/* 사진 업로드/삭제 버튼 */}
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

        {/* 필명 입력 */}
        <div className="section">
          <div className="section-title">필명</div>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="input-style"
          />
        </div>

        {/* 소개 입력 */}
        <div className="section">
          <div className="section-title">내 소개</div>
          <textarea
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            className="input-style"
          />
        </div>

        {/* 확인/취소 버튼 */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="flex-end"
          marginTop={3}
        >
          <Chip label="확인" clickable color="success" onClick={handleSubmit} />
          <Chip label="취소" clickable color="default" onClick={onClose} />
        </Stack>
      </div>
    </div>
  );
};

export default EditModal;
