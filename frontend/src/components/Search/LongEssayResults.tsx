import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import LongEssayList from "../LongEssay/LongEssayList";
import EmptyState from "../EmptyState";

interface Essay {
  essayId: number;
  title: string;
  sentence: string;
  content: string;
  likeCount: number;
  commentCount: number;
  keywords?: string[];
  hostInfo: {
    userId: number;
    userNickname: string;
    profileImgUrl?: string;
  };
  createdAt: string;
  lastModifiedAt: string;
  isLiked: boolean;
}

interface EssayApiResponse {
  status: number;
  success: boolean;
  data: {
    content: Essay[];
    empty: boolean;
    first: boolean;
    last: boolean;
    number: number;
    numberOfElements: number;
    size: number;
    sort: any[];
    totalElements: number;
    totalPages: number;
  };
  timeStamp: string;
}

interface LongEssayResultsProps {
  searchWord: string;
}

const LongEssayResults: React.FC<LongEssayResultsProps> = ({ searchWord }) => {
  const [essays, setEssays] = useState<Essay[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const size = 4;
  const sortRule = "latest";

  useEffect(() => {
    setEssays([]);
    setPage(0);
    setTotalPages(0);
  }, [searchWord]);

  useEffect(() => {
    if (!searchWord) return;
    const fetchEssays = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<EssayApiResponse>(
          "https://i12b206.p.ssafy.io/api/v1/essays/search",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
            params: {
              page,
              size,
              sortRule,
              word: searchWord,
            },
          }
        );
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setEssays(data.content);
          setTotalPages(data.totalPages);
        }
        console.log("장필 검색 API 응답:", response.data.data);
      } catch (err: any) {
        console.error("장필 검색 데이터 로드 실패:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEssays();
  }, [searchWord, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  if (!searchWord) {
    return <Typography>검색어를 입력하세요.</Typography>;
  }

  if (error) {
    return <Typography color="error">에러: {error}</Typography>;
  }

  return (
    <Box mt={4}>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : essays.length === 0 ? (
        <EmptyState message1="등록된 글이 없습니다." />
      ) : (
        <>
          <LongEssayList
            essays={essays}
            setPage={setPage}
            page={page}
            totalPages={totalPages}
          />
          {totalPages > 1 && (
            <Box display="flex" justifyContent="center" mt={2}>
              <Pagination
                count={totalPages}
                page={page + 1}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default LongEssayResults;
