import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import NovelList, { Novel } from "../../components/Novel/NovelList";

interface MyNovelResponse {
  status: number;
  success: boolean;
  data: {
    content: Novel[];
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

interface MyNovelListProps {
  userId: number;
}

const MyNovelList: React.FC<MyNovelListProps> = ({ userId }) => {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based index
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 5; // 한 페이지당 5개씩 표시

  useEffect(() => {
    const fetchMyNovels = async () => {
      setLoading(true);
      setError(null);
      try {
        // userId를 path variable로 전달하는 API 호출
        const url = `https://i12b206.p.ssafy.io/api/v1/novels/users/${userId}`;
        const response = await axios.get<MyNovelResponse>(url, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params: { page, size },
        });
        console.log("MyNovelList API 응답:", response.data.data);
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setNovels(data.content);
          setTotalPages(data.totalPages);
        }
      } catch (err: any) {
        console.error("소설 목록 로드 실패:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMyNovels();
  }, [userId, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1); // Pagination은 1부터 시작하므로 내부 상태는 0부터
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
    return <Typography>등록된 소설이 없습니다.</Typography>;
  }

  return (
    <Box>
      <NovelList novels={novels} currentPage={page} center={true} />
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

export default MyNovelList;
