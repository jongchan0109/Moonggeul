// src/pages/NovelPage.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Pagination,
  CircularProgress,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import IntroNovel from "../components/Novel/IntroNovel";
import NovelList, { Novel } from "../components/Novel/NovelList";

const BASE_API_URL = "https://i12b206.p.ssafy.io/api/v1/novels";

const NovelPage: React.FC = () => {
  const [novels, setNovels] = useState<Novel[]>([]);
  const [page, setPage] = useState<number>(0); // 0-based index
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const size = 10;
  const categories = [
    "전체",
    "판타지",
    "무협",
    "로맨스",
    "스릴러",
    "일상",
    "코믹",
    "포스트 아포칼립스",
  ];

  useEffect(() => {
    const fetchNovels = async () => {
      setLoading(true);
      try {
        const apiUrl =
          selectedCategory === "전체"
            ? BASE_API_URL
            : `${BASE_API_URL}/category`;
        const params: any = { page, size };
        if (selectedCategory !== "전체") {
          params.category = selectedCategory;
        }
        const response = await axios.get(apiUrl, {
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
        console.log("API 응답 데이터:", response.data.data);
      } catch (error) {
        console.error("소설 데이터 로드 실패:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNovels();
  }, [selectedCategory, page]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setPage(0);
  };

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  return (
    <Box>
      <IntroNovel />
      <Stack direction="row" spacing={1} justifyContent="center" mb={4}>
        {categories.map((category) => (
          <Button
            key={category}
            variant="contained"
            sx={{
              borderRadius: "20px",
              backgroundColor:
                category === selectedCategory ? "black" : "#e0e0e0",
              color: category === selectedCategory ? "white" : "black",
              "&:hover": {
                backgroundColor:
                  category === selectedCategory ? "#333" : "#bdbdbd",
              },
            }}
            onClick={() => handleCategoryChange(category)}
          >
            {category}
          </Button>
        ))}
      </Stack>
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box sx={{ width: "90%", margin: "0 auto" }}>
            <NovelList novels={novels} currentPage={page} center={true} />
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

export default NovelPage;
