import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Pagination, CircularProgress } from "@mui/material";
import IntroNovel from "../components/Novel/IntroNovel";
import NovelList, { Novel } from "../components/Novel/NovelList";
import FilterBar from "../components/Novel/FilterBar";
import SortOptions from "../components/SortOptions";

const API_URL = "https://i12b206.p.ssafy.io/api/v1/novels";

const NovelPage: React.FC = () => {
  // 소설 목록 상태
  const [novels, setNovels] = useState<Novel[]>([]);
  // 현재 페이지 (0-based)
  const [page, setPage] = useState<number>(0);
  // 전체 페이지 수
  const [totalPages, setTotalPages] = useState<number>(0);
  // 로딩 상태
  const [loading, setLoading] = useState<boolean>(false);

  // 정렬 옵션: "latest" 또는 "likes"
  const [sort, setSort] = useState<string>("latest");
  // 카테고리 선택: "전체", "코믹", "범죄", "판타지", "일상"
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");

  // 한 페이지당 데이터 개수
  const size = 10;

  // 카테고리 목록
  const categories = ["전체", "코믹", "범죄", "판타지", "일상"];

  // API 호출
  useEffect(() => {
    const fetchNovels = async () => {
      setLoading(true);
      try {
        const params: any = { page, size, sort };
        if (selectedCategory !== "전체") {
          params.category = selectedCategory;
        }
        const response = await axios.get(API_URL, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params,
        });

        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          console.log("API 응답 데이터:", data);
          setNovels(data.content);
          setTotalPages(data.totalPages);
        }
      } catch (error) {
        console.error("소설 데이터 로드 실패:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNovels();
  }, [page, sort, selectedCategory]);

  // 정렬 옵션 변경 시 페이지 초기화
  const handleSortChange = (newSort: string) => {
    setSort(newSort);
    setPage(0);
  };

  // 카테고리 변경 시 페이지 초기화
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setPage(0);
  };

  // 페이지네이션 핸들러 (MUI Pagination은 1부터 시작하므로 내부 상태는 0부터)
  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1);
  };

  return (
    <Box>
      <IntroNovel />

      {/* 필터바: 카테고리 선택 */}
      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* 정렬 옵션 */}
      <Box display="flex" justifyContent="center" mb={2}>
        <SortOptions sort={sort} onSortChange={handleSortChange} />
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <NovelList novels={novels} />
          <Box display="flex" justifyContent="center" mt={2}>
            <Pagination
              count={totalPages}
              page={page + 1}
              onChange={handlePageChange}
              color="primary"
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default NovelPage;
