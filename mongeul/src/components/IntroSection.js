import React from "react";
import GoCreateButton from "./GoCreateButton"; // '만들러 가기' 버튼 컴포넌트

const IntroSection = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "50px",
        backgroundColor: "#fdf6e3",
        borderRadius: "10px",
      }}
    >
      {/* 왼쪽 설명 섹션 */}
      <div>
        <h2 style={{ fontWeight: "bold", fontSize: "28px" }}>
          단필 서비스는 짧고 쉬운 글을 작성할 수 있도록 돕습니다.
        </h2>
        <p style={{ maxWidth: "600px", fontSize: "15px", color: "#666" }}>
          바쁜 일상 속에서도 누구나 쉽게 감정을 기록하고, 감성적인 배경과 함께
          자신의 이야기를 담아낼 수 있습니다. 키워드를 선택하면 글의 영감을
          제공하고, 나만의 디자인으로 시각적인 완성도를 높일 수 있습니다. 단순한
          글쓰기에서 벗어나, 나만의 콘텐츠를 만들어보세요. 지금, 나만의 단필을
          만들어볼까요?
        </p>
        <GoCreateButton
          text="만들러가기"
          onClick={() => alert("단필 만들러 가기!")}
        />
      </div>

      {/* 오른쪽 이미지 영역 */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img
          src="https://mblogthumb-phinf.pstatic.net/MjAxNzA5MTVfNTQg/MDAxNTA1NDU1ODExNDUw.qbdjmcNUcVPAQ_dWHWXOMNSxHYoBcMRdsduqfbH_908g.9Ob6hd6cvisXCue44tuewq1Gu1lP5Jzieiw_u06mdOUg.JPEG.01093283365/KakaoTalk_20170913_134458690.jpg?type=w800"
          alt="단필소개사진1"
          style={{
            width: "100px",
            height: "160px",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
        <img
          src="https://mblogthumb-phinf.pstatic.net/MjAyMTA0MTBfMTkx/MDAxNjE4MDM2NDgwNDc1.U1DT9m98m_Cd9JGD8x3DfBSMrP1p0gRcu96KRQvKflIg.PyLK6ztjvFMgJ6UE0YYU4FlURy9vXXf66sESFIZWt2Ig.JPEG.01093283365/KakaoTalk_20210410_153149756_05.jpg?type=w800"
          alt="단필소개사진2"
          style={{
            width: "140px",
            height: "200px",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkXa87ieD9EoWT9opXmcbBJ20NGR9ielCSNg&s"
          alt="단필소개사진3"
          style={{
            width: "100px",
            height: "160px",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
};

export default IntroSection;
