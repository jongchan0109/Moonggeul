import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { backgrounds } from '../constants/backgrounds';

const BackgroundCarousel = ({ currentBgIndex, setCurrentBgIndex }) => {
  const visibleCount = 3; // 한 번에 표시할 썸네일 개수
  const total = backgrounds.length;
  
  const nextBackground = () => {
    setCurrentBgIndex((prev) => (prev + 1) % total);
  };

  const prevBackground = () => {
    setCurrentBgIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };
  
  // 현재 인덱스 기준으로 3개를 보여주도록 필터링
  const getVisibleThumbnails = () => {
    let start = currentBgIndex - Math.floor(visibleCount / 2);
    if (start < 0) start += total;
    return Array.from({ length: visibleCount }, (_, i) => backgrounds[(start + i) % total]);
  };

  return (
    <div className="carousel-container">
      <h6 className="carousel-title" style={{textAlign:"left"}}>적용할 테마 선택</h6>
      <div className="carousel-wrapper">
        <button onClick={prevBackground} className="carousel-button">
          <ChevronLeft />
        </button>
        <div className="carousel-images">
          {getVisibleThumbnails().map((bg, index) => (
            <div
              key={index}
              className={`thumbnail ${backgrounds.indexOf(bg) === currentBgIndex ? 'active' : ''}`}
              style={{ background: bg }}
              onClick={() => setCurrentBgIndex(backgrounds.indexOf(bg))}
            />
          ))}
        </div>
        <button onClick={nextBackground} className="carousel-button">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

export default BackgroundCarousel;
