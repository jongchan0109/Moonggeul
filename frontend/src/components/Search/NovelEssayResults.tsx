import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import NovelList, { Novel } from "../../components/Novel/NovelList";
import EmptyState from "../EmptyState";

interface NovelApiResponse {
  status: number;
  success: boolean;
  data: {
    content: Novel[];
    pageable: {
      pageNumber: number;
      pageSize: number;
    };
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
  };
  timeStamp: string;
}

interface NovelEssayResultsProps {
  word: string;
}

const NOVEL_API = "https://i12b206.p.ssafy.io/api/v1/novels";

const NovelEssayResults: React.FC<NovelEssayResultsProps> = ({ word }) => {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const size = 10;

  useEffect(() => {
    setNovels([]);
    setPage(0);
    setTotalPages(0);
  }, [word]);

  useEffect(() => {
    const fetchNovels = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiUrl = word === "전체" ? NOVEL_API : `${NOVEL_API}/search`;
        const params: any = { page, size };
        if (word !== "전체") {
          params.word = word;
        }
        const response = await axios.get<NovelApiResponse>(apiUrl, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params,
        });
        console.log(apiUrl);
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setNovels(data.content);
          setTotalPages(data.totalPages);
        }
        console.log("Novel API 응답:", response.data.data);
      } catch (err: any) {
        console.error("소설 데이터 로드 실패:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNovels();
  }, [word, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Typography color="error">에러: {error}</Typography>;
  }

  if (!loading && novels.length === 0) {
    return <EmptyState message1="등록된 글이 없습니다." />;
  }

  return (
    <Box mt={4}>
      <NovelList novels={novels} currentPage={page} />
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
    </Box>
  );
};

export default NovelEssayResults;
