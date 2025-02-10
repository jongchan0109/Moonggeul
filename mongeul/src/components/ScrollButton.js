import React from "react";

const ScrollButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        border: "none",
        background: "none",
        cursor: "pointer",
        fontSize: "20px",
        display: "block",
        margin: "20px auto",
      }}
    >
      <p style={{ maxWidth: "400px", fontSize: "16px", color: "#666" }}>
        지금까지 만들어진 뭉글의 단필
      </p>
      <img
        src="/scrollimg.png" // public 폴더에서 직접 불러오기
        alt="Scroll Down"
        style={{ width: "40px", height: "40px" }}
      />
    </button>
  );
};

export default ScrollButton;
