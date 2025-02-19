import React from "react";
import { Box, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

interface NovelCardProps {
  category: string;
  title: string;
  imgUrl: string | null;
  likeCount: number | null;
  isNew: boolean; // NEW 라벨 표시 여부
}

const NovelCard: React.FC<NovelCardProps> = ({
  category,
  title,
  imgUrl,
  likeCount,
  isNew,
}) => {
  const hasImage = imgUrl !== null;

  return (
    <Box
      sx={{
        width: "220px",
        borderRadius: "12px",
        backgroundColor: "#f7f7f7",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      {hasImage ? (
        <Box
          component="img"
          src={imgUrl ?? ""}
          alt={title}
          sx={{ width: "100%", height: "140px", objectFit: "cover" }}
        />
      ) : (
        <Box sx={{ width: "100%", height: "140px", backgroundColor: "#000" }} />
      )}

      <Box sx={{ p: 1, textAlign: "left" }}>
        <Typography variant="caption" sx={{ color: "#9E9E9E" }}>
          {category}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mt: 0.5 }}>
          {title}
          {isNew && (
            <Box
              component="span"
              sx={{
                color: "#FA755A",
                ml: "5px",
                fontSize: "12px",
                fontWeight: "normal",
              }}
            >
              NEW
            </Box>
          )}
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 0.5,
            justifyContent: "flex-end",
          }}
        >
          <StarIcon sx={{ color: "#F2C94C", fontSize: "16px" }} />
          <Typography variant="body2" sx={{ ml: 0.5 }}>
            ({likeCount ?? 0})
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default NovelCard;
