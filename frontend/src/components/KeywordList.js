// src/components/KeywordList.js

import React from "react";
import "../styles/KeywordList.css"; // 키워드 전용 스타일

const KeywordList = ({ keywords }) => {
  if (!keywords || keywords.length === 0) return null;

  return (
    <div className="keyword-container">
      {keywords.map((tag, index) => (
        <span key={index} className="keyword-tag">
          {tag}
        </span>
      ))}
    </div>
  );
};

export default KeywordList;
