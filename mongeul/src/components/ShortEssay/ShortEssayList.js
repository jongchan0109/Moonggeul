import React from "react";
import Slider from "react-slick";
import ShortEssay from "./ShortEssay";
import EmptyState from "../EmptyState"; //  추가

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ShortEssayList = ({ posts, fetchMore }) => {
  // 캐러셀 설정
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "100px",
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    afterChange: (current) => {
      if (current >= posts.length - 3) {
        console.log("추가 데이터 요청 (슬라이드 끝에 도달)");
        fetchMore();
      }
    },
  };

  return (
    <div
      className="short-essay-container"
      style={{ width: "90%", margin: "auto", paddingTop: "30px" }}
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
              <ShortEssay post={post} width="350px" height="500px" />
            </div>
          ))}
        </Slider>
      )}
    </div>
  );
};

// 커스텀 슬라이더 버튼 (Next)
const CustomNextArrow = (props) => {
  const { className, style, onClick } = props;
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
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      ➡
    </div>
  );
};

// 커스텀 슬라이더 버튼 (Prev)
const CustomPrevArrow = (props) => {
  const { className, style, onClick } = props;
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
        boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
      }}
      onClick={onClick}
    >
      ⬅
    </div>
  );
};

export default ShortEssayList;
