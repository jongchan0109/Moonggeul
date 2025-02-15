import React from "react";
import { Box, Typography } from "@mui/material";
import NovelCard from "./NovelCard";

export interface Novel {
  novelId: number;
  content: string;
  imgUrl: string | null;
  likeCount: number | null;
  commentCount: number | null;
  category: string;
  rating: number;
  title: string;
  createdAt: string;
  lastModifiedAt: string;
}

interface NovelListProps {
  novels: Novel[];
}

const NovelList: React.FC<NovelListProps> = ({ novels }) => {
  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
        }}
      >
        {novels.length > 0 ? (
          novels.map((novel, idx) => (
            <NovelCard
              key={novel.novelId}
              category={novel.category}
              title={novel.title}
              imgUrl={novel.imgUrl}
              likeCount={novel.likeCount}
              // 첫 페이지에서 상위 6개만 NEW 표시 (NovelPage에서 sort가 'latest'인 경우로 가정)
              isNew={idx < 6}
            />
          ))
        ) : (
          <Typography variant="body1" color="text.secondary">
            등록된 글이 없습니다.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default NovelList;
