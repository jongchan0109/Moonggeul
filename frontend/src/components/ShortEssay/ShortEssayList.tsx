// src/components/ShortEssay/ShortEssayList.tsx
import React from "react";
import Slider from "react-slick";
import ShortEssay from "./ShortEssay";
import EmptyState from "../EmptyState";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface ShortEssayListProps {
  posts: any[];
  fetchMore: () => void;
  isFetching?: boolean;
  maxItems?: number;
  slidesToShow?: number;
  centerMode?: boolean;
  infinite?: boolean;
  initialSlideIndex?: number;
  width?: string;
  height?: string;
  hideAction?: boolean;
}

const ShortEssayList: React.FC<ShortEssayListProps> = ({
  posts,
  fetchMore,
  isFetching,
  maxItems = 3,
  slidesToShow = 3,
  centerMode = true,
  infinite = false,
  initialSlideIndex = 0,
  width = "400px",
  height = "550px",
  hideAction = false,
}) => {
  const settings = {
    dots: false,
    arrows: true, // 기본 화살표 대신 우리가 만든 버튼을 사용
    infinite,
    speed: 500,
    slidesToShow: Math.min(slidesToShow, posts.length),
    slidesToScroll: 1,
    centerMode,
    centerPadding: "50px",
    initialSlide: initialSlideIndex,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    afterChange: (current: number) => {
      if (posts.length - current <= maxItems && !isFetching) {
        fetchMore();
      }
    },
  };

  return (
    <div style={{ width: "90%", margin: "auto" }}>
      {posts.length === 0 ? (
        <EmptyState
          message1="아직 등록된 에세이가 없습니다."
          message2="첫 번째 에세이를 작성해보세요!"
        />
      ) : (
        <Slider {...settings}>
          {posts.map((post) => (
            <div key={post.shortEssayId} style={{ padding: "10px" }}>
              <ShortEssay
                post={post}
                width={width}
                height={height}
                hideAction={hideAction}
              />
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};

/** 오른쪽 화살표 버튼 (Next) */
const CustomNextArrow: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}> = ({ style, onClick }) => {
  const arrowStyle: React.CSSProperties = {
    ...style,
    display: onClick ? "block" : "none",
    position: "absolute",
    top: "50%",
    right: "-20px", // 슬라이드 외부에 배치 (필요 시 값 조정)
    transform: "translateY(-50%)",
    zIndex: 2,
    background: "#efebe3", // 회색 원형 배경
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    textAlign: "center",
    lineHeight: "40px",
    cursor: "pointer",
    fontSize: "18px",
    color: "black",
  };

  return (
    <button onClick={onClick} style={arrowStyle}>
      &gt;
    </button>
  );
};

/** 왼쪽 화살표 버튼 (Prev) */
const CustomPrevArrow: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}> = ({ style, onClick }) => {
  const arrowStyle: React.CSSProperties = {
    ...style,
    display: onClick ? "block" : "none",
    position: "absolute",
    top: "50%",
    left: "-20px", // 슬라이드 외부에 배치
    transform: "translateY(-50%)",
    zIndex: 2,
    background: "#efebe3",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    textAlign: "center",
    lineHeight: "40px",
    cursor: "pointer",
    fontSize: "18px",
    color: "black",
  };

  return (
    <button onClick={onClick} style={arrowStyle}>
      &lt;
    </button>
  );
};

export default ShortEssayList;
