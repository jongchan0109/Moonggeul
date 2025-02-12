import React, { useState } from "react";
import KeywordList from "../KeywordList"; // 키워드 리스트 컴포넌트 추가
import Paging from "../Paging"; // 페이지네이션 컴포넌트 추가
import dummyResponse from "../../data/dummyData";
import "../../styles/LongEssayList.css"; // 스타일 적용

const LongEssayList = ({ PAGE_SIZE = 4 }) => {
  const [currentPage, setCurrentPage] = useState(1); // 페이지 상태 (1부터 시작)

  // 더미 데이터에서 필요한 정보 추출
  const essays = dummyResponse.data.content
    ? dummyResponse.data.content.map((essay) => ({
        title: essay.title,
        content: essay.content,
        likes: essay.likeCount,
        comments: essay.commentCount,
        keywords: essay.keywords,
      }))
    : [];

  const totalItemsCount = essays.length; // 전체 아이템 개수

  if (totalItemsCount === 0) {
    console.warn("⚠️ [LongEssayList] 표시할 데이터가 없습니다.");
  }

  // 현재 페이지에 해당하는 데이터만 가져오기
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const currentEssays = essays.slice(startIndex, endIndex);

  // 페이지 변경 핸들러
  const handlePageChange = (pageNumber) => {
    console.log(` 페이지 변경: ${pageNumber}`);
    setCurrentPage(pageNumber);
  };

  return (
    <>
      <div className="essay-list-container">
        <div className="essay-list">
          {currentEssays.length > 0 ? (
            currentEssays.map((essay, index) => (
              <div key={index} className="essay-item">
                <h2 className="essay-title">{essay.title}</h2>
                <p className="essay-content">{essay.content}</p>
                <div className="essay-keywords">
                  <KeywordList keywords={essay.keywords} />
                </div>
                <div className="essay-footer">
                  <span className="essay-likes">공감 {essay.likes}</span>
                  <span className="essay-comments">댓글 {essay.comments}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="no-essays">등록된 글이 없습니다.</p>
          )}
        </div>

        {/* 페이지네이션 컴포넌트 */}
        <Paging
          page={currentPage}
          totalItemsCount={totalItemsCount}
          itemsPerPage={PAGE_SIZE}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};

export default LongEssayList;
