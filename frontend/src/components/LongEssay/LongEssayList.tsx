import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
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
  sentence: string | null;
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
  columns?: number;
  showShortHeader?: boolean;
  showTitle?: boolean;
  showChip?: boolean;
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
  const navigate = useNavigate();
  const [myUser, setMyUser] = useState<{ userId: number } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token"); // 토큰 가져오기
    if (!token) return;

    axios
      .get("https://i12b206.p.ssafy.io/api/v1/users/my", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.success) {
          setMyUser(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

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
            <Box
              key={essay.essayId}
              className="essay-item"
              onClick={() => navigate(`/long-Essay/reading/${essay.essayId}`)}
              sx={{ cursor: "pointer" }}
            >
              {/* 작성자 헤더 (클릭 시 마이페이지 또는 다른 사용자 페이지 이동) */}
              {showShortHeader && (
                <Box
                  onClick={(e) => {
                    e.stopPropagation(); // 부모 클릭 이벤트 방지
                    if (myUser && myUser.userId === essay.hostInfo.userId) {
                      navigate("/mypage");
                    } else {
                      navigate(`/other-user/${essay.hostInfo.userId}`);
                    }
                  }}
                >
                  <ShortEssayHeader hostInfo={essay.hostInfo} />
                </Box>
              )}

              {/* 제목 */}
              {showTitle && (
                <Typography variant="h6" fontWeight="bold" mt={1} align="left">
                  {essay.title}
                </Typography>
              )}

              {/* Sentence 및 Chip */}
              {showChip && essay.sentence && (
                <Stack direction="row" spacing={1} mt={1}>
                  <Chip
                    label={essay.sentence}
                    color="primary"
                    variant="outlined"
                  />
                </Stack>
              )}

              {/* 본문 미리보기 */}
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

      {/* Pagination */}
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
