import React from "react";
import moonggeul from "../../assets/moonggeul.png";
import { Link } from "react-router-dom";

interface ShortEssayHeaderProps {
  hostInfo: {
    userId: number;
    userNickname: string;
    profileImgUrl?: string;
  };
}

const ShortEssayHeader: React.FC<ShortEssayHeaderProps> = ({ hostInfo }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        width: "100%",
      }}
    >
      {/* 이미지를 Link로 감싸 클릭 시 OtherUserPage로 이동 */}
      <Link to={`/other-user/${hostInfo.userId}`}>
        <img
          src={hostInfo.profileImgUrl || moonggeul} // 기본 이미지
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            cursor: "pointer",
          }}
        />
      </Link>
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
