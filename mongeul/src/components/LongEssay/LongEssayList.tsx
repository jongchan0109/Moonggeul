import React from "react";
import KeywordList from "../KeywordList";
import { Pagination, Typography, Chip, Stack, Divider } from "@mui/material";
import ShortEssayHeader from "../ShortEssay/ShortEssayHeader";
import "../../styles/LongEssayList.css";

interface HostInfo {
  userId: number;
  nickname: string;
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
}

const LongEssayList: React.FC<LongEssayListProps> = ({
  essays,
  setPage,
  page,
  totalPages,
}) => {
  return (
    <>
      <div className="essay-list-container">
        <div className="essay-list">
          {essays.length > 0 ? (
            essays.map((essay, index) => (
              <div
                key={essay.essayId}
                className="essay-line"
                style={{ padding: "10px 0" }}
              >
                {/* 작성자 정보 */}
                <ShortEssayHeader hostInfo={essay.hostInfo} />

                {/* 제목 */}
                <Typography variant="h6" fontWeight="bold" mt={1}>
                  {essay.title}
                </Typography>

                {/* 한 문장 (sentence) 키워드 스타일 적용 */}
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
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    height: "4.2em", // 3줄 높이 유지 (기준 폰트 크기 14px, line-height: 1.4em)
                    lineHeight: "1.4em",
                    fontSize: "14px",
                  }}
                >
                  {essay.content}
                </Typography>

                {/* 키워드 */}
                <div className="essay-keywords" style={{ marginTop: "10px" }}>
                  {essay.keywords && <KeywordList keywords={essay.keywords} />}
                </div>

                {/* 하단 정보 */}
                <div className="essay-footer" style={{ marginTop: "10px" }}>
                  <span className="essay-likes">공감 {essay.likeCount}</span>
                  <span className="essay-comments">
                    댓글 {essay.commentCount}
                  </span>
                </div>

                {/* 구분선 */}
                {index < essays.length - 1 && <Divider sx={{ my: 2 }} />}
              </div>
            ))
          ) : (
            <Typography
              className="no-essays"
              variant="body1"
              color="textSecondary"
            >
              등록된 글이 없습니다.
            </Typography>
          )}
        </div>

        {/* MUI 페이지네이션 컴포넌트 */}
        <Pagination
          count={totalPages}
          page={page + 1}
          onChange={(event, value) => setPage(value - 1)}
          shape="rounded"
          color="primary"
          sx={{ display: "flex", justifyContent: "center", mt: 3 }}
        />
      </div>
    </>
  );
};

export default LongEssayList;
