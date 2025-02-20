import React from "react";
import moonggeul from "../assets/moonggeul.png";

interface EmptyStateProps {
  message1: string;
  message2?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message1, message2 }) => {
  return (
    <div
      style={{
        textAlign: "center",
        fontSize: "18px",
        color: "#666",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "50px 0",
        minHeight: "500px", // 리스트 높이 유지
      }}
    >
      <img
        src={moonggeul}
        alt="단필 뭉글"
        style={{
          width: "70px",
          height: "50px",
          borderRadius: "10px",
          objectFit: "cover",
        }}
      />
      <p style={{ margin: 0, fontSize: "16px" }}>{message1}</p>
      {message2 && <p style={{ margin: 0, fontSize: "16px" }}>{message2}</p>}
    </div>
  );
};

export default EmptyState;
