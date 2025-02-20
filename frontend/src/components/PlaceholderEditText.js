import React, { useState, useCallback } from "react";
import { Button } from "@mui/material";

const TextInput = ({
  onTextChange,
  maxLength = 30,
  isDarkMode = false,
  isLoading = false,
  onGenerate,
}) => {
  const [text, setText] = useState("");

  const handleChange = useCallback(
    (e) => {
      const newText = e.target.value;
      if (newText.length <= maxLength) {
        setText(newText);
        onTextChange?.(newText);
      }
    },
    [maxLength, onTextChange]
  );

  const handleGenerateClick = () => {
    if (text.trim() && !isLoading) {
      onGenerate?.(text);
    }
  };

  const styles = {
    container: {
      marginTop: "10px",
      width: "100%",
      height: "100px",
      position: "relative",
      border: `1px solid ${isDarkMode ? "#404040" : "#dee2e6"}`,
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      opacity: isLoading ? 0.7 : 1,
      pointerEvents: isLoading ? "none" : "auto",
    },
    input: {
      width: "90%",
      border: "none",
      outline: "none",
      fontSize: "14px",
      color: isDarkMode ? "#e0e0e0" : "#495057",
      backgroundColor: "transparent",
      textAlign: "center",
    },
    counter: {
      position: "absolute",
      bottom: "8px",
      right: "12px",
      color: isDarkMode ? "#808080" : "#adb5bd",
      fontSize: "12px",
      display: "flex",
      alignItems: "center",
      gap: "2px",
    },
    currentCount: {
      fontSize: "16px",
      fontWeight: "600",
      color: isDarkMode ? "#e0e0e0" : "#495057",
    },
  };

  return (
    <div style={{ width: "100%" }}>
      <div style={{ width: "100%", textAlign: "right" }}>
        <Button
          sx={{
            backgroundColor: "#000000",
            color: "white",
            borderRadius: "20px",
            fontSize: 12,
            paddingY: 1,
            paddingX: 2,
            marginTop: 1,
            opacity: isLoading ? 0.7 : 1,
            transition: "all 0.3s ease-in-out",
            "&:hover": {
              backgroundColor: "#444", // Slightly lighter black on hover
              transform: "scale(1.05)", // Slightly enlarges on hover
            },
          }}
          onClick={handleGenerateClick}
          disabled={isLoading}
        >
          {isLoading ? "생성 중..." : "AI 배경 생성하기"}
        </Button>
      </div>
      <div style={styles.container}>
        <input
          value={text}
          onChange={handleChange}
          placeholder="AI에게 배경을 표현해주세요!"
          style={styles.input}
          type="text"
          disabled={isLoading}
        />
        <span style={styles.counter}>
          <span style={styles.currentCount}>{text.length}</span>/{maxLength}자
        </span>
      </div>
    </div>
  );
};

export default TextInput;
