import React, { useState, useEffect } from "react";
import { Fab } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  // 스크롤 위치에 따라 버튼 표시 여부 결정
  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // 부드럽게 페이지 상단으로 스크롤
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Fab
      onClick={scrollToTop}
      sx={{
        position: "fixed",
        bottom: 24,
        right: 24,
        background: "linear-gradient(135deg, #ff9a9e, #fad0c4)", // 뭉글 분위기에 맞는 그라데이션
        color: "#fff",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
        transition: "transform 0.3s ease-in-out",
        "&:hover": {
          transform: "scale(1.1)",
          background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        },
        display: visible ? "flex" : "none",
      }}
      aria-label="Scroll to top"
    >
      <KeyboardArrowUpIcon sx={{ fontSize: 30 }} />
    </Fab>
  );
};

export default ScrollToTopButton;
