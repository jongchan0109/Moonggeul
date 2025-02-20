import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  const goToHome = () => {
    navigate("/"); // 홈으로 이동
  };

  return (
    <div className="notfound-container">
      <h2 className="notfound-title">404</h2>
      <p className="notfound-message">페이지를 찾을 수 없습니다.</p>
      <button className="notfound-button" onClick={goToHome}>
        홈으로 돌아가기
      </button>
    </div>
  );
};

export default NotFound;
