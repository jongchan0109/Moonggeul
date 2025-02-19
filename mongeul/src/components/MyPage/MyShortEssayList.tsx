// MyShortEssayList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import ShortEssay from "../ShortEssay/ShortEssay";

interface HostInfo {
  userId: number;
  userNickname: string;
  profileImgUrl?: string;
}

interface ShortEssayData {
  shortEssayId: number;
  content: string;
  imgUrl: string | null;
  likeCount: number;
  commentCount: number;
  hostInfo: HostInfo;
  keywords: string[];
  currentKeywords: string[];
  createdAt: string;
  lastModifiedAt: string;
  liked: boolean;
  owner: boolean;
}

interface MyShortEssayResponse {
  status: number;
  data: {
    content: ShortEssayData[];
    empty: boolean;
    first: boolean;
    last: boolean;
    number: number;
    numberOfElements: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
  success: boolean;
  timeStamp: string;
}

interface MyShortEssayListProps {
  userId?: number;
}

const MyShortEssayList: React.FC<MyShortEssayListProps> = ({ userId }) => {
  const [essays, setEssays] = useState<ShortEssayData[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 8; // 한 페이지당 8개씩

  useEffect(() => {
    const fetchEssays = async () => {
      try {
        setLoading(true);
        setError(null);
        const url = `https://i12b206.p.ssafy.io/api/v1/short-essays/users/${userId}`;
        const response = await axios.get<MyShortEssayResponse>(url, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params: { page, size },
        });
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setEssays(data.content);
          setTotalPages(data.totalPages);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEssays();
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
        <Typography>등록된 단필이 없습니다.</Typography>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)", // 한 줄에 4개씩 표시
            gap: "16px",
            padding: "16px",
          }}
        >
          {essays.map((essay) => (
            <ShortEssay
              key={essay.shortEssayId}
              post={essay}
              width="300px"
              height="420px"
              hideAction={false}
              hideHeader={true}
            />
          ))}
        </Box>
      )}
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

export default MyShortEssayList;
