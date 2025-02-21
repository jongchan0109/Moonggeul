// src/pages/LongEssayPage.tsx
import React, { useEffect, useState } from "react";
import IntroSectionLong from "../components/LongEssay/IntroSectionLong";
import LongEssayList from "../components/LongEssay/LongEssayList";
import axios from "axios";
import { Box, Button, Typography } from "@mui/material";

interface HostInfo {
  userId: number;
  userNickname: string;
  profilePath?: string;
}

export interface Essay {
  essayId: number;
  title: string;
  sentence: string;
  content: string;
  likeCount: number;
  commentCount: number;
  keywords?: string[];
  hostInfo: HostInfo;
}

interface EssayApiResponse {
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
  status: number;
  timeStamp: string;
}

const API_URL = "https://i12b206.p.ssafy.io/api/v1/essays";

const LongEssayPage: React.FC = () => {
  const [essays, setEssays] = useState<Essay[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [sortParam, setSortParam] = useState<"latest" | "likes">("latest");
  const size = 4;

  // API 호출 함수
  const fetchEssays = async () => {
    try {
      const response = await axios.get<EssayApiResponse>(API_URL, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        params: { page, size, sort: sortParam },
      });
      if (response.status === 200 && response.data.success) {
        setEssays(response.data.data.content);
        setTotalPages(response.data.data.totalPages);
      }
      console.log(response.data.data);
    } catch (error) {
      console.error("에세이 데이터 로드 실패:", error);
    }
  };

  // sortParam이나 page 변경 시 API 재호출
  useEffect(() => {
    fetchEssays();
  }, [page, sortParam]);

  // 버튼 클릭 핸들러
  const handleSortChange = (sort: "latest" | "likes") => {
    setSortParam(sort);
    setPage(0);
  };

  return (
    <div>
      <IntroSectionLong />
      <Box sx={{ width: "60%", margin: "0 auto", position: "relative", mt: 3 }}>
        {/* 정렬 버튼을 오른쪽 상단에 배치 */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: 0,
            display: "flex",
            gap: 2,
            alignItems: "center",
            zIndex: 1,
          }}
        >
          <Button
            onClick={() => handleSortChange("latest")}
            variant="text"
            sx={{
              color: sortParam === "latest" ? "#666" : "#999",
              fontWeight: "bold",
              borderBottom:
                sortParam === "latest"
                  ? "2px solid #666"
                  : "2px solid transparent",
              borderRadius: 0,
              paddingBottom: "4px",
              textTransform: "none",
            }}
          >
            최신순
          </Button>
          <Button
            onClick={() => handleSortChange("likes")}
            variant="text"
            sx={{
              color: sortParam === "likes" ? "#666" : "#999",
              fontWeight: "bold",
              borderBottom:
                sortParam === "likes"
                  ? "2px solid #666"
                  : "2px solid transparent",
              borderRadius: 0,
              paddingBottom: "4px",
              textTransform: "none",
            }}
          >
            인기순
          </Button>
        </Box>
        <LongEssayList
          essays={essays}
          setPage={setPage}
          page={page}
          totalPages={totalPages}
        />
      </Box>
    </div>
  );
};

export default LongEssayPage;
