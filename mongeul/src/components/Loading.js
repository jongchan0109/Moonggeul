import React from "react";
import "../styles/Loading.css";

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-message">로딩 중입니다. 잠시만 기다려주세요...</p>
    </div>
  );
};

export default Loading;
