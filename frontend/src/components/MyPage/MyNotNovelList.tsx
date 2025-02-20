import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography } from "@mui/material";
// LongEssayList와 Essay 타입 임포트
import LongEssayList, { Essay } from "../LongEssay/LongEssayList";

interface HostInfo {
  userId: number;
  userNickname: string;
  profileImgUrl?: string;
}

export interface Paragraph {
  paragraphId: number;
  content: string;
  likeCount: number;
  commentCount: number | null;
  hostInfo: HostInfo;
  createdAt: string;
  lastModifiedAt: string;
  isFinalized: boolean;
  isClosed: boolean;
  isAdopted: boolean;
  owner: boolean;
  liked: boolean;
}

interface MyParagraphsResponse {
  status: number;
  success: boolean;
  data: {
    content: Paragraph[];
    pageable: {
      pageNumber: number;
      pageSize: number;
      sort: any[];
      offset: number;
      paged: boolean;
      unpaged: boolean;
    };
    last: boolean;
    totalPages: number;
    totalElements: number;
    first: boolean;
    size: number;
    number: number;
    sort: any[];
    numberOfElements: number;
    empty: boolean;
  };
  timeStamp: string;
}

interface MyNotNovelEssayListProps {
  userId: number;
}

const MyNotNoveList: React.FC<MyNotNovelEssayListProps> = ({ userId }) => {
  const [essays, setEssays] = useState<Essay[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based indexing
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 5;
  useEffect(() => {
    const fetchParagraphs = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `https://i12b206.p.ssafy.io/api/v1/paragraphs/users/${userId}`;
        const response = await axios.get<MyParagraphsResponse>(url, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params: { page, size },
        });
        console.log(response.data.data);
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;

          const mappedEssays: Essay[] = data.content.map((paragraph) => ({
            essayId: paragraph.paragraphId,
            title: "문단",
            sentence: paragraph.content.substring(0, 50) + "...",
            content: paragraph.content,
            likeCount: paragraph.likeCount,
            commentCount: paragraph.commentCount ?? 0,
            keywords: [],
            hostInfo: {
              userId: paragraph.hostInfo.userId,
              userNickname: paragraph.hostInfo.userNickname,
              profileImgUrl: paragraph.hostInfo.profileImgUrl,
            },
          }));
          setEssays(mappedEssays);
          setTotalPages(data.totalPages);
        }
      } catch (err: any) {
        console.error("문단 목록 로드 실패:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchParagraphs();
  }, [userId, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  if (error) {
    return <Typography color="error">에러: {error}</Typography>;
  }

  return (
    <Box sx={{ p: 2 }}>
      {loading && (
        <Box display="flex" justifyContent="center" mb={2}>
          <CircularProgress />
        </Box>
      )}
      {essays.length === 0 && !loading ? (
        <Typography>등록된 문단이 없습니다.</Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "60%",
            margin: "0 auto",
          }}
        >
          <LongEssayList
            essays={essays}
            setPage={setPage}
            page={page}
            totalPages={totalPages}
            showShortHeader={false} // 헤더 숨김
            showTitle={false} // 제목 숨김
            showChip={false} // Chip 숨김
          />
        </Box>
      )}
    </Box>
  );
};

export default MyNotNoveList;
