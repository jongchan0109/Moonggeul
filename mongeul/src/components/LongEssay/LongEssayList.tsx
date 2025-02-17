import React from "react";
import { Pagination, Typography, Chip, Stack, Box } from "@mui/material";
import ShortEssayHeader from "../ShortEssay/ShortEssayHeader";
import KeywordList from "../KeywordList";
import "../../styles/LongEssay/LongEssayList.css";

/**
 * LongEssayList.css: 리스트(그리드) 전체 스타일
 */
import "../../styles/LongEssay/LongEssayList.css";

interface HostInfo {
  userId: number;
  userNickname: string;
  profilePath?: string;
}

interface Essay {
  essayId: number;
  title: string;
  sentence: string;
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
  columns?: number; // 한 줄에 몇 개씩 보일지 결정
}

const LongEssayList: React.FC<LongEssayListProps> = ({
  essays,
  setPage,
  page,
  totalPages,
  columns = 1, // 기본 2열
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
              {/* 작성자 정보 */}
              <ShortEssayHeader hostInfo={essay.hostInfo} />

              {/* 제목 */}
              <Typography variant="h6" fontWeight="bold" mt={1} align="left">
                {essay.title}
              </Typography>

              {/* 한 문장 (sentence) */}
              <Stack direction="row" spacing={1} mt={1}>
                <Chip
                  label={essay.sentence}
                  color="primary"
                  variant="outlined"
                />
              </Stack>

              {/* 본문 내용 (최대 3줄 높이 유지) */}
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

              {/* 키워드 */}
              <Box className="essay-keywords" sx={{ mt: 1 }}>
                {essay.keywords && <KeywordList keywords={essay.keywords} />}
              </Box>

              {/* 하단 정보 */}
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

      {/* 페이지네이션 (totalPages > 1일 때만 렌더링) */}
      {totalPages > 1 && (
        <Pagination
          count={totalPages}
          page={page + 1}
          onChange={(event, value) => setPage(value - 1)}
          shape="rounded"
          color="primary"
          sx={{ display: "flex", justifyContent: "center", mt: 3 }}
        />
      )}
    </Box>
  );
};

export default LongEssayList;
