import React from "react";

const ShortEssayContent = ({ imgUrl, keywords = [] }) => {
  return (
    <div style={{ marginTop: "10px", width: "100%" }}>
      {/*  키워드 (최대 3개) */}
      {keywords.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "5px",
          }}
        >
          {keywords.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              style={{
                backgroundColor: "#f1f1f1",
                padding: "5px",
                borderRadius: "5px",
                fontSize: "12px",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/*  이미지 컨테이너 (크기 고정 & 비율 유지) */}
      <div
        style={{
          width: "100%", //  부모 컨테이너 너비 100%
          height: "300px", //  고정된 높이 (원하는 크기로 조정 가능)
          marginTop: "5px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden", //  넘치는 이미지 숨기기
          borderRadius: "10px",
          backgroundColor: "#f0f0f0", //  배경색 추가 (이미지 없을 경우 대비)
        }}
      >
        {imgUrl ? (
          <img
            src={imgUrl}
            alt="Post"
            style={{
              width: "100%", //  컨테이너의 너비를 100%로 맞춤
              height: "100%", //  높이를 컨테이너에 맞춤
              objectFit: "cover", //  크롭 방식 적용 (이미지 넘치지 않도록)
            }}
          />
        ) : (
          <p style={{ fontSize: "14px", color: "gray" }}>이미지가 없습니다</p>
        )}
      </div>
    </div>
  );
};

export default ShortEssayContent;
