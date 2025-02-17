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
  /** 현재 페이지 (0-based). 첫 페이지일 때만 NEW 라벨 표시 */
  currentPage?: number;
  /** 한 줄에 보여줄 소설 카드 수. 이 prop이 전달되면 그리드 레이아웃으로 표시 */
  columns?: number;
}

const NovelList: React.FC<NovelListProps> = ({
  novels,
  currentPage = 0,
  columns,
}) => {
  return (
    <Box sx={{ p: 2 }}>
      {columns ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 2,
            justifyContent: "center",
            textAlign: "left",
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
                isNew={currentPage === 0 && idx < 6}
              />
            ))
          ) : (
            <Typography variant="body1" color="text.secondary">
              등록된 글이 없습니다.
            </Typography>
          )}
        </Box>
      ) : (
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
                isNew={currentPage === 0 && idx < 6}
              />
            ))
          ) : (
            <Typography variant="body1" color="text.secondary">
              등록된 글이 없습니다.
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default NovelList;
