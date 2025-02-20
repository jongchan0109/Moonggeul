import React, { useRef, useState, useEffect } from "react";
import IntroSection from "../components/IntroSection";
import ShortEssayList from "../components/ShortEssay/ShortEssayList";
import ScrollButton from "../components/ScrollButton";
import axios from "axios";
import "../styles/ShortEssay/ShortEssayPage.css";

const API_URL = "https://i12b206.p.ssafy.io/api/v1/short-essays/shorts";

const ShortEssayPage = () => {
  const shortEssaySectionRef = useRef(null);
  const [posts, setPosts] = useState([]); // 에세이 리스트
  const [currentId, setCurrentId] = useState(null); // 마지막 읽은 ID
  const [isFetching, setIsFetching] = useState(false); // API 중복 호출 방지
  const size = 10; // 한 번에 가져올 데이터 개수
  const direction = "next"; // 기본 조회 방향

  //  버튼 클릭 시 스크롤 이동
  const handleScrollToShortEssay = () => {
    if (shortEssaySectionRef.current) {
      shortEssaySectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  //  API 요청 함수 (ShortEssayList에서 요청하지 않고 여기서 요청)
  const fetchShortEssays = async () => {
    if (isFetching) return; // 중복 요청 방지
    setIsFetching(true);

    try {
      console.log(" 데이터 요청 시작");
      const response = await axios.get(API_URL, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        params: {
          currentId: currentId || "",
          size: size,
          direction: direction,
        },
      });
      console.log(response.data.data);

      if (response.status === 200 && response.data.success) {
        const newPosts = response.data.data;
        setPosts((prev) => [...prev, ...newPosts]); // 기존 데이터 유지하면서 추가
        console.log("새 데이터 로드됨:", newPosts);

        if (newPosts.length > 0) {
          setCurrentId(newPosts[newPosts.length - 1].shortEssayId); // 마지막 ID 업데이트
        }
      }
    } catch (error) {
      console.error("단편 에세이 데이터 로드 실패:", error);
    } finally {
      setIsFetching(false);
    }
  };

  //  최초 1회 데이터 로드
  useEffect(() => {
    if (!isFetching) {
      fetchShortEssays();
    }
  }, []);

  return (
    <div className="short">
      {/* 소개 섹션 */}
      <IntroSection />

      {/* 스크롤 버튼 */}
      <div className="text-center">
        <ScrollButton onClick={handleScrollToShortEssay} text={"단필"} />
      </div>

      {/* 단편 에세이 리스트 */}
      <div ref={shortEssaySectionRef} className="short-essay-section">
        <ShortEssayList
          posts={posts}
          fetchMore={fetchShortEssays}
          isFetching={isFetching}
          maxItems={3}
          slidesToShow={3}
          infinite={false}
          centerMode={true}
          initialSlideIndex={1} // 두 번째 슬라이드부터 시작
          width="350px"
          height="500px"
        />
      </div>
    </div>
  );
};

export default ShortEssayPage;
