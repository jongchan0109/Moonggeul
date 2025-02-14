// src/components/LongEssay/LongEssay.js
import React from "react";
import "../../styles/LongEssay.css"; // LongEssay 전용 스타일
import KeywordList from "../KeywordList"; // 키워드 리스트 컴포넌트

interface LongEssayProps {
  title: string;
  content: string;
  likeCount: number;
  commentCount: number;
  keywords?: string[];
  isShow?: boolean; // true이면 하단 정보(공감, 댓글)를 표시
  linesToShow?: number; // 본문 최대 표시 줄 수
  width?: string;
}

const LongEssay: React.FC<LongEssayProps> = ({
  title = "제목",
  content = "글의 내용 초반을 보여줄 부분입니다",
  likeCount,
  commentCount,
  keywords = ["keyword1", "keyword2", "keyword3"],
  isShow = true,
  linesToShow = 2,
  width = "400px",
}) => {
  const fontSize = 13; // px
  const lineHeight = 1.4; // 줄 간격 비율
  const minHeight = `${fontSize * lineHeight * linesToShow}px`; // 최소 높이 계산

  return (
    <div className="article-card" style={{ width }}>
      {/* 제목 영역 */}
      <h2 className="article-title">{title}</h2>

      {/* 키워드 영역 */}
      <div className="article-keywords">
        {keywords && <KeywordList keywords={keywords} />}
      </div>

      {/* 본문 영역 */}
      <div
        className="article-content"
        style={{ fontSize: `${fontSize}px`, lineHeight, minHeight }}
      >
        {content}
      </div>

      {/* 하단 정보 영역 */}
      {isShow && (
        <div className="article-footer">
          <div>
            <span className="article-likes">공감 {likeCount}</span>
            <span className="article-comments">댓글 {commentCount}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LongEssay;
