import React from "react";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

interface ShortEssayContentProps {
  imgUrl?: string;
  currentKeywords?: string[];
  keywords?: string[];
  content?: string; // ✅ 추가됨
  parentWidth?: string;
  parentHeight?: string;
}

const ShortEssayContent: React.FC<ShortEssayContentProps> = ({
  imgUrl,
  currentKeywords = [],
  keywords = [],
  content = "", // ✅ 기본값 추가
  parentWidth = "400px",
  parentHeight = "550px",
}) => {
  const imageHeight = parseInt(parentHeight) * 0.55; // 부모 높이의 55%로 이미지 크기 조정

  return (
    <div style={{ marginTop: "10px", width: "100%" }}>
      {/* 키워드 표시 */}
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

      {/* 이미지 영역 */}
      <div
        style={{
          width: "100%",
          height: `${imageHeight}px`,
          marginTop: "5px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden",
          borderRadius: "10px",
          backgroundColor: "#f0f0f0",
        }}
      >
        {imgUrl ? (
          <img
            src={imgUrl}
            alt="Post"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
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
