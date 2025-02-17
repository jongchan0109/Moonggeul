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
  /**
   * 스크롤(슬라이더) 끝에서 몇 개 이하로 남았을 때 fetchMore를 호출할지 결정
   * 예: maxItems=3 => 남은 아이템이 3개 이하일 때 fetchMore
   */
  maxItems?: number;
  /** 부모에서 전체 슬라이드 중 한 화면에 보여줄 아이템 수 */
  slidesToShow?: number;
  /** centerMode 활성화 여부 (true/false) */
  centerMode?: boolean;
  /** 무한 루프 여부 (true/false) */
  infinite?: boolean;
  /** 초기 슬라이드 인덱스 (0부터 시작) */
  initialSlideIndex?: number;
  /** 부모에서 크기 조정 가능 */
  width?: string;
  height?: string;
  /** 액션 부분(공감, 댓글 등)을 숨길지 여부 */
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
      console.log(
        "afterChange:",
        "currentIndex =",
        current,
        "/ posts.length =",
        posts.length
      );
      if (posts.length - current <= maxItems && !isFetching) {
        console.log("남은 아이템이 적으므로 추가 데이터를 불러옵니다.");
        fetchMore();
      }
    },
  };

  return (
    <div
      className="short-essay-container"
      style={{ width: "90%", margin: "auto" }}
    >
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

// 커스텀 슬라이더 버튼 (Next)
const CustomNextArrow: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}> = ({ className, style, onClick }) => {
  return (
    <div
      className={className}
      style={{
        ...style,
        display: onClick ? "block" : "none",
        background: "rgba(255, 255, 255, 0.8)",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        textAlign: "center",
        lineHeight: "40px",
      }}
      onClick={onClick}
    >
      ➡
    </div>
  );
};

// 커스텀 슬라이더 버튼 (Prev)
const CustomPrevArrow: React.FC<{
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}> = ({ className, style, onClick }) => {
  return (
    <div
      className={className}
      style={{
        ...style,
        display: onClick ? "block" : "none",
        background: "rgba(255, 255, 255, 0.8)",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        textAlign: "center",
        lineHeight: "40px",
      }}
      onClick={onClick}
    >
      ⬅
    </div>
  );
};

export default ShortEssayList;
