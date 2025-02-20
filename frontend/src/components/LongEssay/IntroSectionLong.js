import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/IntroSectionLong.module.css";
import Card from "../Card";
import longImg from "../../assets/longimg.jpg";
import { Button } from "@mui/material";

const IntroSectionLong = () => {
  const [missionText, setMissionText] = useState("미션을 불러오는 중...");
  const [hoveredIndex, setHoveredIndex] = useState(null); // hover 상태 관리

  // 🔹 API 호출하여 미션 데이터 가져오기
  useEffect(() => {
    const fetchMission = async () => {
      console.log("🔍 미션 데이터를 불러오는 중...");

      try {
        const accessToken = localStorage.getItem("access_token");
        console.log("✅ access_token 확인:", accessToken);

        const response = await fetch(
          "https://i12b206.p.ssafy.io/api/v1/phrases",
          {
            method: "GET",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        // 응답 전체를 먼저 확인
        console.log("📩 API 응답:", response);

        const data = await response.json();

        // JSON 데이터 확인
        console.log("📊 API JSON 데이터:", data);

        // ✅ Optional Chaining 사용하여 안전하게 접근
        const phrase = data?.data?.phrase || "오늘의 미션을 불러오는 중...";

        if (data?.success && phrase) {
          setMissionText(phrase);
          console.log("🎯 미션 데이터 설정 완료:", phrase);
        } else {
          setMissionText("미션 데이터를 불러오는 데 실패했습니다.");
          console.error("API 요청 실패: success가 false이거나 phrase가 없음");
        }
      } catch (error) {
        console.error("❌ 미션을 불러오는 데 실패했습니다:", error);
        setMissionText("미션을 가져오는 데 문제가 발생했습니다.");
      }
    };

    fetchMission();
  }, []);

  // 카드 데이터
  const cardData = [
    {
      text: "소개 1",
      title: "미션",
      description:
        "매주 월요일과 목요일, 새로운 미션이 주어집니다. 이 미션을 통해 창의력을 발휘하고 글쓰기 능력을 키워보세요.",
    },
    {
      text: "소개 2",
      title: "오늘의 미션",
      description: missionText, // API에서 받아온 미션을 바로 표시
    },
    {
      text: "소개 3",
      title: "챌린지",
      description:
        "매일 제공되는 글쓰기 미션을 통해 다양한 주제에 도전해보세요. 짧게 시작하고, 일정 시간 내에 몰입해서 글을 완성하는 습관을 길러보세요.",
    },
  ];

  return (
    <div className={styles.cardlarge3}>
      <div className={styles.rectangleParent}>
        <img className={styles.groupChild} alt="장필 미션" src={longImg} />
        <div className={styles.groupItem} />
      </div>

      <div className={styles.frameParent}>
        <div className={styles.div}>
          <p className={styles.p}>장필 : 긴 글</p>
        </div>

        <div className={styles.div1}>
          <p className={styles.missionTitle}>오늘의 미션</p>
          <p className={`${styles.p} ${styles.typingEffect}`}>
            " {missionText} "
          </p>
        </div>
        <Link to={`/long-essay/writing`}>
          <Button variant="outlined" className={styles.btn}>
            장필 참여하기 →
          </Button>
        </Link>
      </div>

      <div className={styles.card8Parent}>
        {cardData.map((card, index) => (
          <div
            key={index}
            className={`${styles} ${
              hoveredIndex === index ? styles.activeCard : ""
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Card
              text={card.text}
              title={card.title}
              description={card.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default IntroSectionLong;
