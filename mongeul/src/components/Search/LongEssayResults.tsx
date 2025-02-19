import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Pagination, Typography } from "@mui/material";
import LongEssayList, { Essay } from "../LongEssay/LongEssayList";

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
    pageable: object;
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
  const [page, setPage] = useState<number>(0); // 0-based index
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 4; // 한 페이지에 4개씩 표시
  const sortRule = "latest";

  // 검색어 변경 시 데이터 초기화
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
              page: page,
              size: size,
              sortRule: sortRule,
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
    <Box>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {essays.length === 0 ? (
            <Typography variant="body1" color="text.secondary">
              검색 결과가 없습니다.
            </Typography>
          ) : (
            <LongEssayList
              essays={essays}
              setPage={setPage}
              page={page}
              totalPages={totalPages}
            />
          )}
        </>
      )}
    </Box>
  );
};

export default LongEssayResults;
