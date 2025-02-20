import React from "react";

const CustomInput = ({
  label = "제목", // 상단에 표시할 라벨
  labelFontSize = "14px", // 상단에 표시할 라벨 크기

  icon, // 아이콘
  onChange, // 입력값 변경시 이벤트
  placeholder = "입력하세요", // placeholder 텍스트
  value = "", // 현재 입력된 텍스트 값
  onEnter, // 엔터키 입력시 이벤트

  width = "100%", // 사용자 정의 가능 너비
  height = "auto", // 사용자 정의 가능 높이
  fontSize = "12px", // 글씨 크기
  iconSize = "12px", // 아이콘 크기
  alignment = "start", // 정렬 1. start, 2. center, 3. end
  borderColor = "#A2A2A6", // 테두리 색상
  borderRadius = "5px", // 테두리 크기
}) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // 줄바꿈 방지
      if (onEnter) {
        onEnter(value);
      }
    }
  };

  return (
    <div style={{ width, fontSize, boxSizing: "border-box" }}>
      {/* 라벨: label prop이 있으면 표시 */}
      {label && (
        <label
          style={{
            display: "block",
            textAlign: "left",
            marginBottom: "8px",
            fontSize: labelFontSize,
            fontWeight: "bold",
          }}
        >
          {label}
        </label>
      )}

      {/* 인풋 + 아이콘이 들어가는 래퍼 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent:
            alignment === "center"
              ? "center"
              : alignment === "end"
              ? "flex-end"
              : "flex-start",
          height,
          padding: "6px 12px",
          backgroundColor: "#fff",
          border: `1px solid ${borderColor}`,
          borderRadius,
          boxSizing: "border-box",
        }}
      >
        {/* 아이콘 영역: icon prop이 있으면 표시 */}
        {icon && (
          <span
            style={{
              fontSize: iconSize,
              marginRight: "12px",
            }}
          >
            {icon}
          </span>
        )}

        {/* 인풋 영역 */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          onKeyDown={handleKeyDown}
          style={{
            border: "none",
            outline: "none",
            fontSize,
            textAlign: "left",
            background: "transparent",
          }}
        />
      </div>
    </div>
  );
};

export default CustomInput;
