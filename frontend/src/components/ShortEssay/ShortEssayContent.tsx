import React from "react";
import { useNavigate } from "react-router-dom";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

interface ShortEssayContentProps {
  imgUrl?: string;
  currentKeywords?: string[];
  keywords?: string[];
  content?: string;
  parentWidth?: string;
  parentHeight?: string;
}

const ShortEssayContent: React.FC<ShortEssayContentProps> = ({
  imgUrl,
  currentKeywords = [],
  keywords = [],
  content = "",
  parentWidth = "400px",
  parentHeight = "550px",
}) => {
  const navigate = useNavigate();

  // 부모 높이의 55%만큼 이미지를 표시
  const imageHeight = parseInt(parentHeight) * 0.55;

  // 키워드 클릭 시 검색 페이지 이동 (nickname 파라미터 + tab=short)
  const handleKeywordClick = (tag: string) => {
    // 예: /search?nickname=여행&tab=short
    navigate(`/search?nickname=${encodeURIComponent(tag)}&tab=short`);
  };

  return (
    <div style={{ marginTop: "10px", width: "100%" }}>
      {/* 키워드 표시 */}
      {keywords.length > 0 && (
        <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
          {keywords.slice(0, 3).map((tag, index) => (
            <Chip
              key={index}
              label={`# ${tag}`}
              variant="outlined"
              onClick={() => handleKeywordClick(tag)} // 클릭 이벤트
              sx={{
                backgroundColor: currentKeywords.includes(tag)
                  ? "#e0e0e0"
                  : "#fff",
                color: "#333",
                fontWeight: currentKeywords.includes(tag) ? "bold" : "normal",
                cursor: "pointer", // 마우스 포인터 표시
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
