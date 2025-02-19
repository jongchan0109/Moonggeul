import React from "react";
import { Pagination, Typography, Chip, Stack, Box } from "@mui/material";
import ShortEssayHeader from "../ShortEssay/ShortEssayHeader";
import KeywordList from "../KeywordList";
import "../../styles/LongEssay/LongEssayList.css";

interface HostInfo {
  userId: number;
  userNickname: string;
  profilePath?: string;
}

export interface Essay {
  essayId: number;
  title: string;
  sentence: string | null; // Allow null
  content: string;
  likeCount: number;
  commentCount: number;
  keywords?: string[];
  hostInfo: HostInfo;
}

interface LongEssayListProps {
  essays: Essay[];
  setPage: (page: number) => void;
  page: number;
  totalPages: number;
  columns?: number; // Number of columns per row
  showShortHeader?: boolean; // 헤더 표시 여부 (기본 true)
  showTitle?: boolean; // 제목 표시 여부 (기본 true)
  showChip?: boolean; // Chip 표시 여부 (기본 true)
}

const LongEssayList: React.FC<LongEssayListProps> = ({
  essays,
  setPage,
  page,
  totalPages,
  columns = 1,
  showShortHeader = true,
  showTitle = true,
  showChip = true,
}) => {
  return (
    <Box className="essay-list-container">
      {essays.length > 0 ? (
        <Box
          className="essay-list-grid"
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 3,
            textAlign: "left",
          }}
        >
          {essays.map((essay) => (
            <Box key={essay.essayId} className="essay-item">
              {/* 헤더 렌더링 여부 */}
              {showShortHeader && (
                <ShortEssayHeader hostInfo={essay.hostInfo} />
              )}

              {/* 제목 렌더링 여부 */}
              {showTitle && (
                <Typography variant="h6" fontWeight="bold" mt={1} align="left">
                  {essay.title}
                </Typography>
              )}

              {/* Sentence 및 Chip 렌더링 (showChip가 true일 경우) */}
              {showChip && essay.sentence && (
                <Stack direction="row" spacing={1} mt={1}>
                  <Chip
                    label={essay.sentence}
                    color="primary"
                    variant="outlined"
                  />
                </Stack>
              )}

              {/* Content (최대 3줄) */}
              <Typography
                variant="body2"
                mt={1}
                align="left"
                sx={{
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  height: "4.2em",
                  lineHeight: "1.4em",
                  fontSize: "14px",
                }}
              >
                {essay.content}
              </Typography>

              {/* Keywords */}
              <Box className="essay-keywords" sx={{ mt: 1 }}>
                {essay.keywords && <KeywordList keywords={essay.keywords} />}
              </Box>

              {/* Footer (좋아요, 댓글 등) */}
              <Box
                className="essay-footer"
                sx={{
                  mt: 1,
                  display: "flex",
                  gap: 2,
                  fontSize: "13px",
                  color: "#999",
                  textAlign: "left",
                }}
              >
                <span>좋아요 {essay.likeCount}</span>
                <span>댓글 {essay.commentCount}</span>
              </Box>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography variant="body1" color="text.secondary" align="left">
          등록된 글이 없습니다.
        </Typography>
      )}

      {/* Pagination (totalPages > 1인 경우 렌더링) */}
      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page + 1}
          onChange={(event, value) => setPage(value - 1)}
          color="primary"
          sx={{ display: "flex", justifyContent: "center", mt: 3 }}
        />
      )}
    </Box>
  );
};

export default LongEssayList;
