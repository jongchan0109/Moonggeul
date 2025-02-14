import React from "react";
import moonggeul from "../../assets/moonggeul.png";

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
        src={hostInfo.profileImgUrl || moonggeul} // 기본 이미지 제공
        alt={hostInfo.nickname}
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
      </div>
    </div>
  );
};

export default ShortEssayHeader;
