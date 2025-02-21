import React, { useEffect, useState } from "react";
import { Button, Avatar, Typography, Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import "../../styles/Novel/IntroNovel.css";
import moonggeul from "../../assets/moonggeul.png";

const avatarPositions = [
  { top: "20%", left: "10%" },
  { top: "15%", left: "70%" },
  { top: "60%", left: "5%" },
  { top: "60%", left: "85%" },
  { top: "70%", left: "30%" },
  { top: "25%", left: "90%" },
];

const avatars = [
  "https://randomuser.me/api/portraits/women/1.jpg",
  "https://randomuser.me/api/portraits/men/1.jpg",
  "https://randomuser.me/api/portraits/women/2.jpg",
  "https://randomuser.me/api/portraits/men/2.jpg",
  "https://randomuser.me/api/portraits/women/3.jpg",
  "https://randomuser.me/api/portraits/men/3.jpg",
];

const IntroNovel: React.FC = () => {
  const [visibleAvatars, setVisibleAvatars] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleAvatars((prev) => (prev < avatars.length ? prev + 1 : prev));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Container maxWidth="lg" disableGutters className="intro-novel-container">
      {/* 순차적으로 나타나는 아바타들 */}
      {avatars.slice(0, visibleAvatars).map((src, index) => (
        <Avatar
          key={index}
          src={src}
          className="intro-novel-avatar"
          style={{
            position: "absolute",
            top: avatarPositions[index].top,
            left: avatarPositions[index].left,
            opacity: 1,
            transition: "opacity 1.5s ease-in-out",
          }}
        />
      ))}

      {/* 중앙 컨텐츠 */}
      <Box
        className="intro-novel-content"
        sx={{
          position: "absolute",

          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          연필 : 글
        </Typography>
        <Typography variant="subtitle1" color="textSecondary" mt={2}>
          릴레이로 참여하여 1편의 소설을 완성하다
        </Typography>
        <Avatar src={moonggeul} className="intro-novel-main-avatar" />
        <Typography variant="body1" mt={2} mb={2}>
          하루에 6편의 글이 생산되고 있습니다.
          <br />
          쉽게 참여하고, 빠른 완성을 경험해보세요.
        </Typography>
        <Link to="/novel/current">
        <Button variant="outlined" className="intro-novel-button">
          연필 참여하기 →
        </Button>
        </Link>
      </Box>
    </Container>
  );
};

export default IntroNovel;
