// src/components/Novel/NovelList.tsx
import React from "react";
import { Box, Typography } from "@mui/material";
import NovelCard from "./NovelCard";
import {Link} from "react-router-dom";
// Novel 타입을 export합니다.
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
  /** true이면 그리드 아이템을 가운데 정렬 */
  center?: boolean;
}

const NovelList: React.FC<NovelListProps> = ({
  novels,
  currentPage = 0,
  columns,
  center = false,
}) => {
  const renderCards = () => {
    if (novels.length === 0) {
      return (
        <Typography variant="body1" color="text.secondary">
          등록된 글이 없습니다.
        </Typography>
      );
    }
    return novels.map((novel, idx) => (
        <Link to={`/novel/reading/${novel.novelId}`} style={{ textDecoration: "none", color:"inherit"}}>
      <NovelCard
        key={novel.novelId}
        category={novel.category}
        title={novel.title}
        imgUrl={novel.imgUrl}
        likeCount={novel.likeCount}
        isNew={currentPage === 0 && idx < 6}
      />
      </Link>
    ));
  };
  return (
    <Box sx={{ p: 2 }}>
      {columns ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 2,
            justifyItems: center ? "center" : "start", // center prop에 따라 정렬
            textAlign: "left",
          }}
        >
          {renderCards()}
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: center ? "center" : "flex-start", // center prop에 따라 정렬
          }}
        >
          {renderCards()}
        </Box>
      )}
    </Box>
  );
};

export default NovelList;
