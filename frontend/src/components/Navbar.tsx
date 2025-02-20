import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import ExpandableSearch from "./ExpandableSearch";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("access_token");
  const isLoggedIn = Boolean(accessToken && accessToken.trim() !== "");

  const handleProfileClick = () => {
    // 로그인 상태가 아니라면 로그인 페이지로 이동
    if (!isLoggedIn) {
      localStorage.setItem("lastVisitedPage", window.location.pathname);
      navigate("/login");
    } else {
      // 로그인 상태라면 로그아웃 처리 후 로그인 페이지로 이동
      localStorage.removeItem("access_token");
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
          <button className="icon-button" onClick={handleProfileClick}>
            {isLoggedIn ? "로그아웃" : "로그인"}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
