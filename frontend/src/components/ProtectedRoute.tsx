// src/components/ProtectedRoute.tsx
import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import loginBanner from "../assets/moonggeullogo2.png";
import loginmooggeul from "../assets/moonggeul.png";

const ProtectedRoute: React.FC = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("access_token");
  const [open, setOpen] = useState<boolean>(!accessToken);

  const handleClose = () => {
    setOpen(false);
    navigate("/login");
  };

  if (!accessToken) {
    return (
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            position: "relative",
            backgroundImage: `url(${loginmooggeul})`,
            backgroundSize: "contain", // 변경: contain으로 설정하여 이미지가 꽉 차지 않도록 함
            backgroundRepeat: "no-repeat", // 반복 없이 한 번만 표시
            backgroundPosition: "center", // 중앙에 위치
            borderRadius: 3,
            p: 3,
            color: "#fff",
          },
        }}
      >
        {/* 어두운 오버레이 */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            borderRadius: 3,
            zIndex: 0,
          }}
        />
        <DialogTitle
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 1,
            fontWeight: "bold",
            fontSize: 24,
            zIndex: 1,
          }}
        >
          <LockIcon fontSize="large" sx={{ color: "#fff" }} />
          로그인 필요
        </DialogTitle>
        <DialogContent sx={{ position: "relative", zIndex: 1 }}>
          <Typography variant="body1">
            뭉글의 뭉친 글을 보고 싶으면, 로그인을 해주세요!
          </Typography>
        </DialogContent>
        <DialogActions sx={{ position: "relative", zIndex: 1 }}>
          <Button
            onClick={handleClose}
            sx={{ color: "#fff", fontWeight: "bold" }}
            autoFocus
          >
            확인
          </Button>
        </DialogActions>
      </Dialog>
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;
