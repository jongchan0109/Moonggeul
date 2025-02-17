import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Pagination, Typography } from "@mui/material";
import NovelList, { Novel } from "../../components/Novel/NovelList";

interface NovelApiResponse {
  status: number;
  success: boolean;
  data: {
    content: Novel[];
    pageable: {
      pageNumber: number;
      pageSize: number;
      // 기타 필드
    };
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    // 기타 필드
  };
  timeStamp: string;
}

interface NovelSearchResultsProps {
  category: string; // 선택된 카테고리 (예: "전체", "판타지", "무협", 등)
}

const NOVEL_API = "https://i12b206.p.ssafy.io/api/v1/novels";

const NovelSearchResults: React.FC<NovelSearchResultsProps> = ({
  category,
}) => {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based index
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 10; // 페이지당 10개씩 표시

  // 검색 카테고리가 바뀌면 기존 데이터를 초기화
  useEffect(() => {
    setNovels([]);
    setPage(0);
    setTotalPages(0);
  }, [category]);

  useEffect(() => {
    const fetchNovels = async () => {
      setLoading(true);
      setError(null);
      try {
        const apiUrl =
          category === "전체" ? NOVEL_API : `${NOVEL_API}/category`;
        const params: any = { page, size };
        if (category !== "전체") {
          params.category = category;
        }
        const response = await axios.get<NovelApiResponse>(apiUrl, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params,
        });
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
  }, [category, page]);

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
    return <Typography>검색 결과가 없습니다.</Typography>;
  }

  return (
    <Box>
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

export default NovelSearchResults;
