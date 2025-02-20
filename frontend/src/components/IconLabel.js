import React from "react";

const IconLabel = ({
  icon, // 비활성화 아이콘
  activeIcon, // 활성화된 아이콘
  onClick, // 클릭시 이벤트
  
  
  label = "Default", // 텍스트 라벨
  isActive = false, // 활성 상태 여부
  width = "100%", // 사용자 정의 가능 너비
  fontSize = "24px", // 글씨 크기
  iconSize = "24px", // 아이콘 크기
  alignment = "start" // 정렬 1. start, 2. center, 3. end
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: alignment === 'center' ? 'center' : alignment === 'end' ? 'flex-end' : 'flex-start',
        width: width,
        padding: "12px 16px",
        cursor: "pointer",
        backgroundColor: isActive ? "#f5f5f5" : "transparent",
        borderRadius: "12px",
        fontSize: fontSize,
        fontWeight: isActive ? "bold" : "normal",
      }}
      onClick={onClick}
    >
      <span style={{ fontSize: iconSize, marginRight: "12px" }}>
        {isActive ? activeIcon : icon}
      </span>
      <span>{label}</span>
    </div>
  );
};

export default IconLabel;
