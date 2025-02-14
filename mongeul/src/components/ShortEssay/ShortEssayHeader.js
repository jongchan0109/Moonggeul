import React from "react";

const ShortEssayHeader = ({ hostInfo }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        width: "100%",
      }}
    >
      <img
        src={hostInfo.profileImgUrl || "https://via.placeholder.com/40"} // 기본 이미지 제공
        alt={hostInfo.userNickname}
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
        }}
      />
      <div>
        <h4
          style={{
            fontSize: "16px",
            fontWeight: "bold",
            margin: 0,
            textAlign: "left",
          }}
        >
          {hostInfo.userNickname}
        </h4>
        <p style={{ fontSize: "12px", color: "gray", margin: 0 }}>
          '에세이 작성자 소개 부분' 추가해야 함. api에 없음
        </p>
      </div>
    </div>
  );
};

export default ShortEssayHeader;
