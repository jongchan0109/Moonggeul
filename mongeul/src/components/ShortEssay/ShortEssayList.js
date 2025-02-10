import React, { useState } from "react";
import Slider from "react-slick";
import ShortEssay from "./ShortEssay";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ShortEssayList = ({ posts }) => {
  const [currentSlide, setCurrentSlide] = useState(2); // 중앙 카드 인덱스

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3, //  3개 카드만 보이도록 조정 (겹치는 문제 해결)
    slidesToScroll: 1,
    centerMode: true, //  중앙 정렬 모드 유지
    centerPadding: "100px", //  양옆 카드 크기 조절
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex), //  상태 업데이트
  };

  return (
    <div style={{ width: "90%", margin: "auto", paddingTop: "30px" }}>
      <Slider {...settings}>
        {posts.map((post, index) => (
          <div
            key={post.shortEssayId}
            style={{
              transform: index === currentSlide ? "scale(1.0)" : "scale(0.85)", //  중앙 카드만 크게
              opacity: index === currentSlide ? "1" : "0.5", //  양옆 카드는 흐리게
              transition:
                "transform 0.3s ease-in-out, opacity 0.3s ease-in-out", //  부드러운 전환 효과
              padding: "10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden", //  슬라이드 겹침 방지
            }}
          >
            <ShortEssay post={post} width="350px" height="500px" />{" "}
            {/*  카드 크기 조정 */}
          </div>
        ))}
      </Slider>
    </div>
  );
};

//  커스텀 슬라이더 버튼 (Next)
const CustomNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "rgba(255, 255, 255, 0.8)",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        textAlign: "center",
        lineHeight: "40px",
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      ➡
    </div>
  );
};

//  커스텀 슬라이더 버튼 (Prev)
const CustomPrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "rgba(255, 255, 255, 0.8)",
        borderRadius: "50%",
        width: "40px",
        height: "40px",
        textAlign: "center",
        lineHeight: "40px",
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      ⬅
    </div>
  );
};

export default ShortEssayList;
