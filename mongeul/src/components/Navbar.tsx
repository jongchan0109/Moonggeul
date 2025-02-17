import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import ExpandableSearch from "./ExpandableSearch";

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    if (window.location.pathname !== "/login") {
      localStorage.setItem("lastVisitedPage", window.location.pathname);
    }

    if (!localStorage.getItem("access_token")) {
      navigate("/login");
    } else {
      localStorage.setItem("access_token", "");
      navigate("/login");
    }
  };

  const handleSearch = (nickname: string) => {
    if (nickname.trim()) {
      navigate(`/search?nickname=${encodeURIComponent(nickname)}`);
    }
  };

  return (
    <header className="navbar-container">
      <div className="navbar-top-bar"></div>
      <nav className="navbar">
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
            🧑
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
