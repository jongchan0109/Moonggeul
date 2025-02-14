import React from "react";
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
          <a href="/" aria-label="뭉글 메인 페이지로 이동">
            <div className="navbar-logo"></div>
          </a>
          <div className="navbar-links">
            <a href="/short-essay">단필</a>
            <a href="/long-essay">장필</a>
            <a href="/novel">연필</a>
            <a href="/mypage">마이페이지</a>
          </div>
        </div>

        {/* 오른쪽: 검색 및 아이콘 */}
        <div className="navbar-right">
          <ExpandableSearch />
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
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
