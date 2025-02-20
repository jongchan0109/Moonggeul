import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography, Button } from "@mui/material";
import LongEssayList from "../LongEssay/LongEssayList"; // 장필 표시 컴포넌트

interface HostInfo {
  userId: number;
  userNickname: string;
  profileImgUrl?: string;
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
  createDate: string;
  lastModifyDate: string;
  isLiked: boolean;
  owner: boolean;
}

interface MyLongEssayResponse {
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
    totalElements: number;
    totalPages: number;
  };
  timeStamp: string;
}

interface MyLongEssayListProps {
  userId: number;
}

const MyLongEssayList: React.FC<MyLongEssayListProps> = ({ userId }) => {
  const [essays, setEssays] = useState<Essay[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const size = 6; // 한 페이지당 3개씩 조회

  useEffect(() => {
    const fetchEssays = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `https://i12b206.p.ssafy.io/api/v1/essays/users/${userId}`;
        const response = await axios.get<MyLongEssayResponse>(url, {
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
        console.log("장필 API 응답:", response.data.data);
      } catch (err: any) {
        console.error("장필 목록 로드 실패:", err);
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
    setPage(value - 1); // Pagination은 1부터 시작하므로 내부 상태는 0부터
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
        <Typography>등록된 장필이 없습니다.</Typography>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "80%",
            margin: "0 auto",
          }}
        >
          <LongEssayList
            essays={essays}
            setPage={setPage}
            page={page}
            totalPages={totalPages}
            columns={2}
            showShortHeader={false}
          />
        </Box>
      )}
      <Button variant="outlined" sx={{ mt: 2 }}>
        단필 참여하기 →
      </Button>
    </Box>
  );
};

export default MyLongEssayList;
