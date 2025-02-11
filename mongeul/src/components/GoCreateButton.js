import React from "react";

const GoCreateButton = ({ onClick, text }) => {
  return (
    <button
      onClick={onClick}
      style={{
        marginTop: "20px",
        padding: "12px 20px",
        fontSize: "16px",
        border: "none",
        backgroundColor: "#fff",
        borderRadius: "10px",
        cursor: "pointer",
        boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      {text}
      <span>→</span>
    </button>
  );
};

export default GoCreateButton;
