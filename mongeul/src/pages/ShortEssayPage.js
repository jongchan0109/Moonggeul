import React, { useRef } from "react";
import IntroSection from "../components/IntroSection";
import ShortEssayList from "../components/ShortEssay/ShortEssayList";
import dummyPosts from "../data/dummyPosts";
import ScrollButton from "../components/ScrollButton";

const ShortEssayPage = () => {
  // 특정 요소를 참조하기 위한 useRef 생성
  const shortEssaySectionRef = useRef(null);

  // 버튼 클릭 시 해당 섹션으로 부드럽게 스크롤 이동하는 함수
  const handleScrollToShortEssay = () => {
    if (shortEssaySectionRef.current) {
      shortEssaySectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* 소개 섹션 (스크롤 버튼 포함) */}
      <IntroSection />

      {/* 스크롤 버튼 (버튼 클릭 시 스크롤 이동 실행) */}
      <div className="text-center">
        <ScrollButton onClick={handleScrollToShortEssay} text={"단필"} />
      </div>

      {/* 단필 리스트 (스크롤 이동 대상) */}
      <div ref={shortEssaySectionRef}>
        <ShortEssayList posts={dummyPosts} />
      </div>
    </div>
  );
};

export default ShortEssayPage;
