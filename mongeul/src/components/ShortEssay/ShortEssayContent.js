import React from "react";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

const ShortEssayContent = ({ imgUrl, currentKeywords = [], keywords = [] }) => {
  return (
    <div style={{ marginTop: "10px", width: "100%" }}>
      {/* 🔹 키워드 (최대 3개, 선택된 키워드만 스타일 변경) */}
      {currentKeywords.length > 0 && (
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {currentKeywords.slice(0, 3).map((tag, index) => (
            <Chip
              key={index}
              label={`# ${tag}`}
              variant="outlined"
              sx={{
                backgroundColor: keywords.includes(tag) ? "#e0e0e0" : "#fff",
                color: "#333",
                fontWeight: keywords.includes(tag) ? "bold" : "normal",
              }}
            />
          ))}
        </Stack>
      )}

      {/* 🔹 이미지 컨테이너 (크기 고정 & 비율 유지) */}
      <div
        style={{
          width: "100%", // 부모 컨테이너 너비 100%
          height: "300px", // 고정된 높이
          marginTop: "5px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden", // 넘치는 이미지 숨기기
          borderRadius: "10px",
          backgroundColor: "#f0f0f0", // 이미지 없을 경우 대비
        }}
      >
        {imgUrl ? (
          <img
            src={imgUrl}
            alt="Post"
            style={{
              width: "100%", // 컨테이너의 너비를 100%로 맞춤
              height: "100%", // 높이를 컨테이너에 맞춤
              objectFit: "cover", // 크롭 방식 적용 (이미지 넘치지 않도록)
            }}
          />
        ) : (
          <p style={{ fontSize: "14px", color: "gray" }}>이미지가 없습니다</p>
        )}
      </div>
    </div>
  );
};

export default ShortEssayContent;
