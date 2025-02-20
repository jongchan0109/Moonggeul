import React from "react";

export type CommentInputProps = {
  label?: string;
  value: string;
  onChange: (newValue: string) => void;
  onSubmit: () => void;
};

const CommentInput: React.FC<CommentInputProps> = ({
  label = "댓글 입력",
  value,
  onChange,
  onSubmit,
}) => {
  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      console.log("Enter pressed");
      onSubmit();
    }
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      {label && <label style={{ fontWeight: "bold" }}>{label}</label>}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyUp={handleKeyUp}
        placeholder="댓글을 입력하세요..."
        style={{
          flexGrow: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={onSubmit}
        style={{
          padding: "8px 16px",
          background: "none", // 배경색 없음
          border: "1px solid #333",
          color: "#333",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        등록
      </button>
    </div>
  );
};

export default CommentInput;
