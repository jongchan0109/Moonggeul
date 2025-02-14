import React, { useState, useEffect } from "react";
import "../styles/LongEssayWritingPage.css";
import fullScreenIcon from "../assets/icons/button-fullscreen.png";
import darkModeIcon from "../assets/icons/button-darkmode.png";
import lightModeIcon from "../assets/icons/button-lightmode.png";
import recommandSubIcon from "../assets/icons/button-recommandsub.png";

const LongEssayWritingPage: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);
  const [isTopicVisible, setIsTopicVisible] = useState(false);
  const [title, setTitle] = useState("");

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const fetchTopic = async () => {
    try {
      const response = await fetch(
        "https://i12b206.p.ssafy.io/api/v1/phrases",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      if (data.success) {
        setTopic(data.data.phrase);
        setIsTopicVisible((prev) => !prev);
      }
    } catch (error) {
      console.error("Failed to fetch topic:", error);
    }
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className={`long-essay-container ${isDarkMode ? "dark-mode" : ""}`}>
      <div className="layout">
        <div className="sidebar-controls">
          <button onClick={toggleDarkMode} aria-label="다크 모드">
            <img
              src={isDarkMode ? lightModeIcon : darkModeIcon}
              alt="모드 전환 아이콘"
            />
          </button>
          <button onClick={toggleFullScreen} aria-label="전체 화면">
            <img src={fullScreenIcon} alt="전체 화면 아이콘" />
          </button>
          <button onClick={fetchTopic} aria-label="오늘의 추천 주제">
            <img src={recommandSubIcon} alt="추천 주제 아이콘" />
          </button>
        </div>

        <div className="content-wrapper">
          {isTopicVisible && (
            <div className="topic-popup">
              <h2>오늘의 추천 주제</h2>
              <p>{topic}</p>
            </div>
          )}

          <div className="writing-area">
            <input
              type="text"
              className="title-input"
              placeholder="제목을 입력하세요..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="content-input"
              placeholder="여기에 글을 작성하세요..."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LongEssayWritingPage;
