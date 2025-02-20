import React, { useState, useCallback, useRef } from "react";
import PreviewArea from "../components/PreviewArea";
import BackgroundCarousel from "../components/BackgroundCarousel";
import TextEditor from "../components/TextEditor";
import { backgrounds } from "../constants/backgrounds";
import "../styles/ShortEssay.css";
import PlaceholderText from "../components/PlaceholderEditText";
import moonggeul from "../assets/moonggeul.png";

const ShortEssayWritingPage = () => {
  const [text, setText] = useState("");
  const [previewText, setPreviewText] = useState("");
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [generatedBackground, setGeneratedBackground] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const previewRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState("#000000");

  const handleTextChange = useCallback((newText) => {
    setText(newText);
  }, []);

  const handleGenerateBackground = async (inputText) => {
    setIsLoading(true);
    try {
      const accessToken = localStorage.getItem("access_token");
      const response = await fetch(
        "https://i12b206.p.ssafy.io/api/v1/short-essays/create-cover",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`, // ✅ 수정됨
          },
          body: JSON.stringify({
            prompt: inputText,
          }),
        }
      );

      const data = await response.json();
      console.log(data);
      console.log(data.data.uploadUrl);
      if (data.success) {
        setGeneratedBackground(data.data.uploadUrl);
        setCurrentBgIndex(-1); // 캐러셀 배경 선택 해제
      }
    } catch (error) {
      console.error("Background generation failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const currentBackground = generatedBackground
    ? `linear-gradient(rgba(255, 255, 255,0.3), rgba(255, 255, 255, 0.3)), url(${generatedBackground})`
    : `url(${backgrounds[currentBgIndex]})`; // ✅ 수정됨

  // 캐러셀에서 배경 선택 시
  const handleBgIndexChange = (newIndex) => {
    setCurrentBgIndex(newIndex);
    setGeneratedBackground(null); // AI 생성 배경 초기화
  };

  const MAX_CHARS = 50;

  // 설명 섹션 토글 함수
  const toggleExplanation = () => {
    setShowExplanation((prev) => !prev);
  };

  const explanationCardStyle = {
    marginTop: "20px",
    minWidth: "500px",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    background: "#ffffff",
    transition: "opacity 0.3s ease-in-out",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#333",
  };

  const moonggeulStyle = {
    width: "100px", // 기본 크기
    maxWidth: "120px",
    minWidth: "80px",
    cursor: "pointer",
    transition: "transform 0.2s ease",
  };

  const moonggeulHoverStyle = {
    transform: "scale(1.05)",
  };

  const colorOptions = [
    "#fff",
    "#000000",
    "#FF5733",
    "#3498DB",
    "#2ECC71",
    "#F1C40F",
  ];

  return (
    <div className="container">
      <div className="container">
        {/* 컬러칩 영역 (오른쪽 상단) */}
        <div
          style={{
            position: "absolute",
            bottom: "140px", // 뭉글이 위에 위치
            right: "52px",
            display: "flex",
            flexDirection: "column", //  세로 정렬
            alignItems: "center",
            gap: "8px",
          }}
        >
          {colorOptions.map((color) => (
            <div
              key={color}
              style={{
                width: "25px",
                height: "25px",
                borderRadius: "50%",
                backgroundColor: color,
                cursor: "pointer",
                outline: selectedColor === color ? "3px solid #333" : "none",
                transition: "transform 0.2s ease-in-out",
              }}
              onClick={() => setSelectedColor(color)}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "scale(1.2)")
              }
              onMouseOut={(e) => (e.currentTarget.style.transform = "none")}
            />
          ))}
        </div>

        <div className="left-panel">
          <div ref={previewRef} style={{ width: "100%", marginTop: "30px" }}>
            <PreviewArea
              text={previewText}
              background={currentBackground}
              textColor={selectedColor}
            />
          </div>
          <PlaceholderText
            onTextChange={handleTextChange}
            maxLength={30}
            isLoading={isLoading}
            onGenerate={handleGenerateBackground}
          />
        </div>
        <div className="right-panel">
          <TextEditor
            text={previewText}
            setText={setPreviewText}
            MAX_CHARS={MAX_CHARS}
            previewRef={previewRef}
          />
          <BackgroundCarousel
            currentBgIndex={currentBgIndex}
            setCurrentBgIndex={handleBgIndexChange}
          />
          {/* 뭉글이 영역 (오른쪽 하단) */}
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              right: "20px",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            {showExplanation && (
              <div
                style={{
                  ...explanationCardStyle,
                  marginRight: "100px",
                  transform: showExplanation
                    ? "translateX(0)"
                    : "translateX(100%)",
                  opacity: showExplanation ? 1 : 0,
                }}
              >
                <h3 style={{ marginBottom: "10px", fontWeight: "600px" }}>
                  뭉글이가 알려주는 글쓰기 팁
                </h3>
                <p style={{ lineHeight: 1.6 }}>
                  {"안녕하세요! 저는 뭉글이입니다.\n이 공간에서는 글쓰기에 도움이 되는 키워드와 배경을 제공해드려요.\n현대적인 디자인과 깔끔한 레이아웃으로 구성된 이 페이지에서,\n여러분의 창의적인 아이디어가 빛나길 바랍니다."
                    .split("\n")
                    .map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                </p>
              </div>
            )}
            <img
              src={moonggeul}
              alt="Moonggeul"
              style={moonggeulStyle}
              onClick={toggleExplanation}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform =
                  moonggeulHoverStyle.transform)
              }
              onMouseOut={(e) => (e.currentTarget.style.transform = "none")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortEssayWritingPage;
