import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import ShortEssayList from "../../components/ShortEssay/ShortEssayList";

interface ShortEssay {
  shortEssayId: number;
  title: string;
  content: string;
  // 추가적으로 필요한 필드들...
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

  // 기본 값: 최신순, size 10
  const sortRule = "latest";
  const size = 10;

  // 검색어가 변경되면 데이터 초기화
  useEffect(() => {
    setShortEssays([]);
    setPage(0);
    setTotalPages(0);
  }, [searchKeyword]);

  // API 호출
  useEffect(() => {
    if (!searchKeyword) return;
    const fetchShortEssays = async () => {
      setLoading(true);
      try {
        const response = await axios.get<ShortEssayApiResponse>(
          "https://i12b206.p.ssafy.io/api/v1/short-essays/keyword",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
            params: {
              sortRule,
              keyword: searchKeyword,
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
    setPage(value - 1); // MUI Pagination은 1부터 시작하므로
  };

  return (
    <Box>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {shortEssays.length === 0 ? (
            <Typography variant="body1" color="text.secondary">
              검색 결과가 없습니다.
            </Typography>
          ) : (
            <ShortEssayList
              posts={shortEssays}
              fetchMore={() => {}}
              slidesToShow={4}
              infinite={false}
              centerMode={false}
              initialSlideIndex={0}
              width="300px"
              height="450px"
            />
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
        </>
      )}
    </Box>
  );
};

export default ShortEssayResults;
