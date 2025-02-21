// src/pages/MainPage.tsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  CircularProgress,
} from "@mui/material";
import Slider from "react-slick";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import ShortEssayList from "../components/ShortEssay/ShortEssayList";
import LongEssayList from "../components/LongEssay/LongEssayList";
import NovelList, { Novel } from "../components/Novel/NovelList";
import CustomButton from "../components/CustomButton";
import "../styles/MainPage.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import IntroNovel from "../components/Novel/IntroNovel";
import { Link } from "react-router-dom";

// assets 폴더의 파일들
import banner1 from "../assets/banners/banner1.jpg";
import banner2 from "../assets/banners/banner2.jpg";
import banner3 from "../assets/banners/banner3.jpg";
import previewVideo from "../assets/banners/preview.mp4";

const SHORT_ESSAY_API =
  "https://i12b206.p.ssafy.io/api/v1/short-essays/not-login";
const LONG_ESSAY_API = "https://i12b206.p.ssafy.io/api/v1/essays";
const NOVEL_API = "https://i12b206.p.ssafy.io/api/v1/novels";

interface BannerItem {
  type: "image" | "video";
  src: string;
  title: string;
  section: string;
  description: string;
}

const MainPage: React.FC = () => {
  // 단필 데이터
  const [shortEssays, setShortEssays] = useState<any[]>([]);
  const shortEssaySize = 4;

  // 장필 데이터
  const [longEssays, setLongEssays] = useState<any[]>([]);
  const longEssaySize = 4;

  // 연필(소설) 데이터
  const [novels, setNovels] = useState<Novel[]>([]);
  const [novelPage, setNovelPage] = useState<number>(0);
  const [novelTotalPages, setNovelTotalPages] = useState<number>(0);
  const [novelLoading, setNovelLoading] = useState<boolean>(false);
  const novelCategories = [
    "전체",
    "판타지",
    "무협",
    "로맨스",
    "스릴러",
    "일상",
    "코믹",
    "포스트 아포칼립스",
  ];
  const [selectedNovelCategory, setSelectedNovelCategory] =
    useState<string>("전체");
  const novelSize = 4;

  // 단필 API
  useEffect(() => {
    const fetchShortEssays = async () => {
      try {
        const response = await axios.get(SHORT_ESSAY_API, {
          params: { size: shortEssaySize },
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });
        console.log("단필 응답:", response.data);
        if (response.status === 200 && response.data.success) {
          setShortEssays(response.data.data);
        }
      } catch (error) {
        console.error("단필 에러:", error);
      }
    };
    fetchShortEssays();
  }, []);

  // 장필 API
  useEffect(() => {
    const fetchLongEssays = async () => {
      try {
        const response = await axios.get(LONG_ESSAY_API, {
          params: { page: 0, size: longEssaySize, sort: "latest" },
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        });
        console.log("장필 응답:", response.data);
        if (response.status === 200 && response.data.success) {
          const data = response.data.data;
          setLongEssays(data.content || data);
        }
      } catch (error) {
        console.error("장필 에러:", error);
      }
    };
    fetchLongEssays();
  }, []);

  // 연필(소설) API
  useEffect(() => {
    const fetchNovels = async () => {
      setNovelLoading(true);
      try {
        const apiUrl =
          selectedNovelCategory === "전체"
            ? NOVEL_API
            : `${NOVEL_API}/category`;
        const params: any = { page: novelPage, size: novelSize };
        if (selectedNovelCategory !== "전체") {
          params.category = selectedNovelCategory;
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
          setNovelTotalPages(data.totalPages);
        }
        console.log("연필 응답 데이터:", response.data.data);
      } catch (error) {
        console.error("연필 데이터 로드 실패:", error);
      } finally {
        setNovelLoading(false);
      }
    };
    fetchNovels();
  }, [selectedNovelCategory]);

  const handleNovelCategoryChange = (category: string) => {
    setSelectedNovelCategory(category);
    setNovelPage(0);
  };

  // 캐러셀 설정
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  const bannerItems: BannerItem[] = [
    {
      type: "image",
      src: banner1,
      title: "미션을 통한 나만의 글",
      section: "장필",
      description: "당신의 인생 이야기를 장필로 완성하세요",
    },
    {
      type: "image",
      src: banner2,
      title: "키워드로 시작하는 짧은 글",
      section: "단필",
      description: "간결하지만 강렬한 단필로 소통하세요",
    },
    {
      type: "image",
      src: banner3,
      title: "쉽게 만드는 릴레이 소설",
      section: "연필",
      description: "여러 사람이 함께하는 창작의 즐거움, 연필에서 시작됩니다",
    },
    // {
    //   type: "video",
    //   src: banner3,
    //   section: "뭉글",
    //   title: "미리보기 영상",
    //   description: "이곳에서 서비스를 미리 체험해보세요",
    // },
  ];

  return (
    <div className="main-container">
      {/* 배너 캐러셀 */}
      <Box className="banner-carousel">
        <Slider {...carouselSettings}>
          {bannerItems.map((banner, index) => (
            <Box key={index} className="banner-slide">
              {banner.type === "image" ? (
                <img
                  src={banner.src}
                  alt={banner.title}
                  className="banner-img"
                />
              ) : (
                <video
                  src={banner.src}
                  autoPlay
                  loop
                  muted
                  className="banner-img"
                />
              )}
              {/* 겹치는 텍스트 박스 */}
              <Box
                sx={{
                  position: "absolute",
                  top: "15%",
                  left: "10%",
                  color: "#fff",
                  display: "flex",
                  flexDirection: "column",
                  textAlign: "left",
                  gap: "8px",
                }}
              >
                {/* 버튼 모양 텍스트 */}
                <Box
                  sx={{
                    display: "inline-block",
                    backgroundColor: "#e0d3ae", // 노란색 계열
                    color: "#000",
                    padding: "10px 18px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    width: "fit-content",
                    "&:hover": {
                      backgroundColor: "#fff",
                    },
                  }}
                >
                  <Link
                    to={
                      banner.section === "단필"
                        ? "/short-essay/writing"
                        : banner.section === "장필"
                        ? "/long-essay/writing"
                        : "/novel/current"
                    }
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                      {banner.section} 참여하기
                    </Typography>
                  </Link>
                </Box>
                {/* 큰 글씨 */}
                <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                  {banner.title}
                </Typography>

                {/* 조금 작은 글씨 */}
                <Typography variant="body1" sx={{ fontSize: "16px" }}>
                  {banner.description}
                </Typography>
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>

      {/* 단필 섹션 */}
      <section className="short-section">
        <Box textAlign="center" mt={10} mb={3}>
          <Typography variant="h5" fontWeight="bold">
            단필
          </Typography>
          <Typography variant="body2" color="textSecondary" mb={7}>
            키워드로 만드는 짧은 글, 시작하다
          </Typography>
          <ShortEssayList
            posts={shortEssays}
            fetchMore={() => {}}
            maxItems={3}
            slidesToShow={3}
            infinite={false}
            centerMode={false}
            initialSlideIndex={0}
            width="300px"
            height="450px"
            hideAction={true}
          />
        </Box>

        <Box textAlign="center" sx={{ fontWeight: "bold", mt: 8 }}>
          <CustomButton
            text="단필 바로가기 →"
            to="/short-essay"
            sx={{ fontWeight: "bold" }}
          />
        </Box>
      </section>

      {/* 장필 섹션 */}
      <section className="full-width-section">
        <Typography variant="h5" fontWeight="bold" mb={2}>
          장필
        </Typography>
        <Typography variant="body2" color="textSecondary" mb={7}>
          미션을 통한 나만의 글, 완성하다
        </Typography>
        <LongEssayList
          essays={longEssays}
          setPage={() => {}}
          page={0}
          totalPages={1}
          columns={2}
        />
        <Box textAlign="center" sx={{ fontWeight: "bold", mt: 8 }}>
          <CustomButton
            text="장필 바로가기 →"
            to="/long-essay"
            sx={{ fontWeight: "bold" }}
          />
        </Box>
      </section>

      {/* 연필 섹션 */}
      <section className="main-section">
        <Typography variant="h5" fontWeight="bold" mb={2}>
          새로운 연필
        </Typography>
        <Typography variant="body2" color="textSecondary" mb={7}>
          릴레이로 만드는 새로운 글, 함께하다
        </Typography>
        <Stack direction="row" spacing={1} justifyContent="center" mb={4}>
          {novelCategories.map((category, index) => (
            <Button
              key={index}
              variant="contained"
              sx={{
                borderRadius: "20px",
                backgroundColor:
                  category === selectedNovelCategory ? "black" : "#e0e0e0",
                color: category === selectedNovelCategory ? "white" : "black",
                "&:hover": {
                  backgroundColor:
                    category === selectedNovelCategory ? "#333" : "#bdbdbd",
                },
              }}
              onClick={() => handleNovelCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </Stack>
        {novelLoading ? (
          <Box display="flex" justifyContent="center" mt={8}>
            <CircularProgress />
          </Box>
        ) : (
          <Box display="flex" justifyContent="center" mt={8}>
            <NovelList novels={novels} currentPage={novelPage} columns={4} />
          </Box>
        )}
        {/* 연필 섹션 버튼 */}
        <Box>
          <CustomButton
            text="연필 바로가기 →"
            to="/novel"
            sx={{ fontWeight: "bold", mt: 4 }}
          />
        </Box>
      </section>
    </div>
  );
};

export default MainPage;
