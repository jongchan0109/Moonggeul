import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import ShortEssay from "../../components/ShortEssay/ShortEssay";
import EmptyState from "../EmptyState";

interface ShortEssay {
  shortEssayId: number;
  title: string;
  content: string;
  hostInfo: {
    userId: number;
    userNickname: string;
    profileImgUrl?: string;
  };
  likeCount: number;
  commentCount: number;
  createdAt: string;
  isLiked: boolean;
  keywords?: string[];
}

interface ShortEssayApiResponse {
  status: number;
  success: boolean;
  data: {
    content: ShortEssay[];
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

interface ShortEssayResultsProps {
  searchKeyword: string;
}

const ShortEssayResults: React.FC<ShortEssayResultsProps> = ({
  searchKeyword,
}) => {
  const [shortEssays, setShortEssays] = useState<ShortEssay[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based index
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const sortRule = "latest";
  const size = 8;

  // 검색어 변경 시 상태 초기화
  useEffect(() => {
    setShortEssays([]);
    setPage(0);
    setTotalPages(0);
  }, [searchKeyword]);

  useEffect(() => {
    if (!searchKeyword) return;
    const fetchShortEssays = async () => {
      setLoading(true);
      try {
        const response = await axios.get<ShortEssayApiResponse>(
          "https://i12b206.p.ssafy.io/api/v1/short-essays",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
            params: {
              sortRule,
              word: searchKeyword,
              size,
              page,
            },
          }
        );
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setShortEssays(data.content);
          setTotalPages(data.totalPages);
        }
        console.log("단필 API 응답 데이터:", response.data.data);
      } catch (error) {
        console.error("단필 데이터 로드 실패:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchShortEssays();
  }, [searchKeyword, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  return (
    <Box mt={4}>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : shortEssays.length === 0 ? (
        <EmptyState message1="등록된 글이 없습니다." />
      ) : (
        <>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "16px",
              p: "16px",
            }}
          >
            {shortEssays.map((essay) => (
              <ShortEssay
                key={essay.shortEssayId}
                post={essay}
                width="300px"
                height="460px"
                hideAction={false}
                hideHeader={false}
              />
            ))}
          </Box>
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

export default ShortEssayResults;
