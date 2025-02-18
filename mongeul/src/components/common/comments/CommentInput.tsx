// src/components/common/comments/CommentInput.tsx
import React from "react";

type CommentInputProps = {
  label?: string;
  value: string;
  onChange: (newValue: string) => void;
  onEnter?: () => void; // Enter 키 입력 시 호출되는 함수
  onClick?: () => void; // 버튼 클릭 시 호출되는 함수
};

const CommentInput: React.FC<CommentInputProps> = ({
  label = "댓글 입력",
  value,
  onChange,
  onEnter,
  onClick,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onEnter) {
      e.preventDefault();
      onEnter();
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {label && <label style={{ fontWeight: "bold" }}>{label}</label>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="댓글을 입력하세요..."
        style={{
          flexGrow: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      {/* 클릭 가능한 버튼 추가 */}
      <button
        onClick={onClick}
        style={{
          padding: "8px 16px",
          backgroundColor: "#333",
          color: "#fff",
          borderRadius: "4px",
          border: "none",
          cursor: "pointer",
        }}
      >
        등록
      </button>
    </div>
  );
};

export default CommentInput;
