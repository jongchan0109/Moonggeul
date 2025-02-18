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
import "../declare.d";

const SHORT_ESSAY_API =
  "https://i12b206.p.ssafy.io/api/v1/short-essays/not-login";
const LONG_ESSAY_API = "https://i12b206.p.ssafy.io/api/v1/essays";
const NOVEL_API = "https://i12b206.p.ssafy.io/api/v1/novels";

const MainPage: React.FC = () => {
  const navigate = useNavigate();

  // 메인페이지 전반에 사용되는 카테고리 (단필/장필은 기존, 연필은 아래 novelCategories 사용)
  const categories = [
    "마감임박",
    "패키지",
    "국내숙소",
    "해외숙소",
    "투어·티켓",
  ];

  // 단필 데이터
  const [shortEssays, setShortEssays] = useState<any[]>([]);
  const shortEssaySize = 4;

  // 장필 데이터 (4개만 보여주기)
  const [longEssays, setLongEssays] = useState<any[]>([]);
  const longEssaySize = 4;

  // 연필(소설) 데이터 및 필터/페이지 상태 (메인페이지용 Novel 섹션)
  const [novels, setNovels] = useState<Novel[]>([]);
  // novelPage 추가 – 0-based index (페이지네이션은 제거할 것이므로 고정값으로 0 사용해도 됨)
  const [novelPage, setNovelPage] = useState<number>(0);
  const [novelTotalPages, setNovelTotalPages] = useState<number>(0);
  const [novelLoading, setNovelLoading] = useState<boolean>(false);
  // 연필 카테고리 목록
  const novelCategories = [
    "전체",
    "판타지",
    "무협",
    "로맨스",
    "스릴러",
    "일상",
    "코믹",
  ];
  const [selectedNovelCategory, setSelectedNovelCategory] =
    useState<string>("전체");
  const novelSize = 4; // 메인페이지에서는 4개씩 표시

  // 단필 API 호출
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

  // 장필 API 호출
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

  // 연필(소설) API 호출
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

  const bannerImages = [
    {
      imgUrl:
        "https://lh4.googleusercontent.com/proxy/ge-W0qefgtQ_IJHa5leZqC6R9T9IfMDlY47Nl92B87N8xcoeG9QUc0oh9NCsCUxsed85vWZhYdazbRfvaNzRIqUcCTZgqlnyL7V_syHSk3VjbKFZjD7v",
      title: "장필 - 미션을 통한 나만의 글",
      description: "당신의 인생 이야기를 장필로 완성하세요",
    },
    {
      imgUrl:
        "https://lh4.googleusercontent.com/proxy/ge-W0qefgtQ_IJHa5leZqC6R9T9IfMDlY47Nl92B87N8xcoeG9QUc0oh9NCsCUxsed85vWZhYdazbRfvaNzRIqUcCTZgqlnyL7V_syHSk3VjbKFZjD7v",
      title: "단필 - 키워드로 시작하는 짧은 글",
      description: "간결하지만 강렬한 단필로 소통하세요",
    },
    {
      imgUrl:
        "https://lh4.googleusercontent.com/proxy/ge-W0qefgtQ_IJHa5leZqC6R9T9IfMDlY47Nl92B87N8xcoeG9QUc0oh9NCsCUxsed85vWZhYdazbRfvaNzRIqUcCTZgqlnyL7V_syHSk3VjbKFZjD7v",
      title: "연필 - 쉽게 만드는 릴레이 소설",
      description: "여러 사람이 함께하는 창작의 즐거움, 연필에서 시작됩니다",
    },
    {
      imgUrl:
        "https://lh4.googleusercontent.com/proxy/ge-W0qefgtQ_IJHa5leZqC6R9T9IfMDlY47Nl92B87N8xcoeG9QUc0oh9NCsCUxsed85vWZhYdazbRfvaNzRIqUcCTZgqlnyL7V_syHSk3VjbKFZjD7v",
      title: "마이페이지 - 친구들과 연결하는 나만의 공간",
      description: "친구들과 소통하며 당신의 이야기를 공유하세요",
    },
  ];

  return (
    <div className="main-container">
      {/* 배너 캐러셀 */}
      <Box className="banner-carousel">
        <Slider {...carouselSettings}>
          {bannerImages.map((banner, index) => (
            <Box key={index} className="banner-slide">
              <img
                src={banner.imgUrl}
                alt={banner.title}
                className="banner-img"
              />
              <Box className="banner-text">
                <Typography variant="h6" fontWeight="bold">
                  {banner.title}
                </Typography>
                <Typography variant="body2">{banner.description}</Typography>
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>

      {/* 단필 섹션 */}
      <section className="section-short">
        <Box textAlign="center" mt={20} mb={3}>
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
        <Box textAlign="center" mt={4}>
          <CustomButton text="단필 바로가기 →" to="/short-essay" />
        </Box>
      </section>

      {/* 장필 섹션 (4개만, 페이지네이션 없음) */}
      <section className="section">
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
        <Box textAlign="center" mt={4}>
          <CustomButton text="장필 바로가기 →" to="/long-essay" />
        </Box>
      </section>

      {/* 연필 섹션 (NovelPage와 유사, size=4, 페이지네이션 없음) */}
      <section className="section">
        <Typography variant="h5" fontWeight="bold" mb={2}>
          연필 랭킹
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
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <NovelList novels={novels} currentPage={novelPage} columns={4} />
        )}
        <Box textAlign="center" mt={4}>
          <CustomButton text="연필 바로가기 →" to="/novel" />
        </Box>
      </section>
    </div>
  );
};

export default MainPage;
