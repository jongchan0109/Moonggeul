import React from "react";
import "../styles/ScrollButton.css"; //  CSS 파일 추가

const ScrollButton = ({ onClick, text }) => {
  return (
    <button
      onClick={onClick}
      className="scroll-button" //  CSS 애니메이션 적용
    >
      {/* 설명 텍스트 */}
      <p className="scroll-text">
        지금까지 만들어진 <span className="highlight-moongeul">뭉글</span>의{" "}
        {text}
      </p>
      {/* 이미지 */}
      <img
        src="/scrollimg.png"
        alt="Scroll Down"
        className="scroll-img" //  CSS 애니메이션 적용
      />
    </button>
  );
};

export default ScrollButton;
