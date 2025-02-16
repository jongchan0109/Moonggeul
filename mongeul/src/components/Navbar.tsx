import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import ExpandableSearch from "./ExpandableSearch"; // 검색 창 컴포넌트 가져오기

const Navbar: React.FC = () => {
  const handleProfileClick = () => {
    // 현재 경로가 로그인 페이지가 아닌 경우에만 저장
    if (window.location.pathname !== "/login") {
      localStorage.setItem("lastVisitedPage", window.location.pathname);
    }
    if (!localStorage.getItem("access_token")) window.location.href = "/login";
    else {
      localStorage.setItem("access_token", "");
  const navigate = useNavigate();

  // 검색어 입력 후 Enter 시 호출되는 함수
  const handleSearch = (nickname: string) => {
    if (nickname.trim()) {
      navigate(`/search?nickname=${encodeURIComponent(nickname)}`);
    }
  };

  return (
    <header className="navbar-container">
      {/* 베이지색 상단 줄 */}
      <div className="navbar-top-bar"></div>

      {/* 검정색 Navbar */}
      <nav className="navbar">
        {/* 왼쪽: 로고와 메뉴 */}
        <div className="navbar-left">
          <Link to="/" aria-label="뭉글 메인 페이지로 이동">
            <div className="navbar-logo"></div>
          </Link>
          <div className="navbar-links">
            <Link to="/short-essay">단필</Link>
            <Link to="/long-essay">장필</Link>
            <Link to="/novel">연필</Link>
            <Link to="/mypage">마이페이지</Link>
          </div>
        </div>

        {/* 오른쪽: 검색 및 아이콘 */}
        <div className="navbar-right">
          <ExpandableSearch onSearch={handleSearch} />
          <button className="icon-button" aria-label="다크 모드">
            🌙
          </button>
          <button className="icon-button" aria-label="알림 확인">
            🔔
          </button>
          <button
            className="icon-button"
            aria-label="프로필"
            onClick={handleProfileClick}
          >
            <a href="/login">🧑</a>
          <button className="icon-button" aria-label="프로필">
            <Link to="/login">🧑</Link>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
