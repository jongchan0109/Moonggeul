import React from "react";
import { Button } from "@mui/material";
import moonggeul from "../assets/moonggeul.png";
import { Link } from "react-router-dom";
const IntroSection = ({ buttonColor = "#1976d2" }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "50px 100px",
        background: "linear-gradient(to bottom, #fdf6e3, #fff)", // 올바른 그라데이션 적용
        borderRadius: "10px",
        gap: "40px", // 텍스트와 이미지 사이 간격 추가
      }}
    >
      {/* 왼쪽 설명 섹션 */}
      <div style={{ maxWidth: "600px", textAlign: "left" }}>
        <h2
          style={{
            fontWeight: "bold",
            fontSize: "24px",
            lineHeight: "1.4",
            color: "#333",
            marginBottom: "16px",
          }}
        >
          단필 : 짧은 글
        </h2>

        <p style={{ fontSize: "16px", color: "#444", lineHeight: "1.7" }}>
          바쁜 일상 속에서도 누구나 쉽게 감정을 기록하고, <br />
          감성적인 배경과 함께{" "}
          <span style={{ fontWeight: "bold", color: "#5092c1" }}>
            자신의 이야기
          </span>
          를 담아낼 수 있습니다.
        </p>
        <p style={{ fontSize: "16px", color: "#444", lineHeight: "1.7" }}>
          키워드를 선택하면 글의 영감을 제공하고, <br />{" "}
          <span style={{ fontWeight: "bold", color: "#5092c1" }}>
            나만의 디자인
          </span>
          으로 시각적인 완성도를 높일 수 있습니다.
        </p>
        <p style={{ fontSize: "16px", color: "#444", lineHeight: "1.7" }}>
          단순한 글쓰기를 넘어, 하나의 작품처럼{" "}
          <span style={{ fontWeight: "bold", color: "#5092c1" }}>
            당신의 감성
          </span>
          을 표현해 보세요.
        </p>

        <p
          style={{
            fontWeight: "bold",
            fontSize: "18px",
            color: "#444",
            marginTop: "20px",
          }}
        >
          지금, 당신만의 단필을 시작해볼까요? ✨
        </p>

        {/* 버튼 스타일 조정 */}
        <Link to="/short-essay/writing" style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: "#fff",
                  color: "#5092c1",
                  mt: 1.5, // marginTop 최적화
                  px: 3,
                  py: 1.5,
                  fontWeight: "bold",
                  fontSize: "16px",
                  borderRadius: "30px",
                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    backgroundColor: "#5092c1",
                    color: "#fff",
                    boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.25)",
                  },
                }}
              >
                단필 참여하기 →
              </Button>
            </Link>
      </div>

      {/* 오른쪽 이미지 영역 */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "16px",
          marginRight: "20px",
        }}
      >
        <img
          src={moonggeul}
          alt="단필 뭉글"
          style={{
            width: "450px",
            height: "400px",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
};

export default IntroSection;
