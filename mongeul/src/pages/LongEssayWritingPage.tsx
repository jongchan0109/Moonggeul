import React, { useState, useEffect, useRef } from "react";
import "../styles/LongEssayWritingPage.css";
import fullScreenIcon from "../assets/icons/button-fullscreen.png";
import miniScreenIcon from "../assets/icons/button-minimize.png";
import darkModeIcon from "../assets/icons/button-darkmode.png";
import lightModeIcon from "../assets/icons/button-lightmode.png";
import recommandSubIcon from "../assets/icons/button-recommandsub.png";
import downloadIcon from "../assets/icons/button-download.png";

// Custom Hook: 텍스트 영역 높이 자동 조정
const useAutosizeTextArea = (
  textAreaRef: HTMLTextAreaElement | null,
  value: string
) => {
  useEffect(() => {
    if (textAreaRef) {
      const currentScrollPos = window.scrollY;
      textAreaRef.style.height = "auto";
      textAreaRef.style.height = `${textAreaRef.scrollHeight}px`;
      window.scrollTo(0, currentScrollPos);
    }
  }, [textAreaRef, value]);
};

const LongEssayWritingPage: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [topic, setTopic] = useState<string | null>(null);
  const [isTopicVisible, setIsTopicVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [showSaveOptions, setShowSaveOptions] = useState(false); // 팝오버 상태 관리
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  // Custom Hook 적용
  useAutosizeTextArea(textAreaRef.current, content);

  // 콘텐츠 변경 핸들러
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  // 전체 화면 상태 관리
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // 추천 주제 가져오기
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

  // 다크 모드 토글
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  // 전체 화면 토글
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // 최종 저장 API 호출
  const handleSave = async () => {
    const requestBody = { title, content };
    try {
      const response = await fetch("http://i12b206.p.ssafy.io/api/v1/essays", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) throw new Error("저장 요청 실패");
      alert("저장 완료!");
    } catch (error) {
      console.error(error);
      alert("저장 중 오류가 발생했습니다.");
    }
  };

  // 임시저장 기능 (추후 API 추가 예정)
  const handleTempSave = async () => {
    alert("임시저장 기능은 추후 구현됩니다.");
  };

  return (
    <div className={`long-essay-container ${isDarkMode ? "dark-mode" : ""}`}>
      <div className="layout">
        <div className="sidebar-controls">
          {/* 다크 모드 버튼 */}
          <button onClick={toggleDarkMode} aria-label="다크 모드">
            <img
              src={isDarkMode ? lightModeIcon : darkModeIcon}
              alt="모드 전환 아이콘"
            />
          </button>

          {/* 전체 화면 버튼 */}
          <button onClick={toggleFullScreen} aria-label="전체 화면">
            <img
              src={isFullScreen ? miniScreenIcon : fullScreenIcon}
              alt={isFullScreen ? "축소 화면 아이콘" : "전체 화면 아이콘"}
            />
          </button>

          {/* 추천 주제 버튼 */}
          <button onClick={fetchTopic} aria-label="오늘의 추천 주제">
            <img src={recommandSubIcon} alt="추천 주제 아이콘" />
          </button>

          {/* 저장 버튼 */}
          <div style={{ position: "relative" }}>
            <button onClick={() => setShowSaveOptions((prev) => !prev)}>
              <img src={downloadIcon} alt="저장 아이콘" />
            </button>
            {showSaveOptions && (
              <div className="save-options">
                <button
                  onClick={() => {
                    handleTempSave();
                    setShowSaveOptions(false);
                  }}
                >
                  임시저장
                </button>
                <button
                  onClick={() => {
                    handleSave();
                    setShowSaveOptions(false);
                  }}
                >
                  저장
                </button>
              </div>
            )}
          </div>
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
              ref={textAreaRef}
              className="content-input"
              placeholder="여기에 글을 작성하세요..."
              value={content}
              onChange={handleContentChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LongEssayWritingPage;
