// src/components/IntroSectionLong.js
import React from "react";
import { Link } from "react-router-dom";
import styles from "../../styles/IntroSectionLong.module.css";
import Card from "../Card";
import longImg from "../../assets/longimg.jpg";
import { Button } from "@mui/material";

const IntroSectionLong = () => {
  const cardData = [
    {
      text: "미션 1",
      title: "앞뒤 문장이 일치",
      description:
        "첫 문장과 마지막 문장이 똑같이 이어지도록 작성해보세요. 독창적인 연결 고리가 당신의 글에 특별함을 더합니다.",
    },
    {
      text: "미션 2",
      title: "원하는 문장 포함",
      description:
        "마음에 드는 한 문장을 반드시 포함하여, 나만의 스토리를 만들어보세요. 색다른 표현으로 이야기를 완성합니다.",
    },
    {
      text: "미션 3",
      title: "자유로운 주제 도전",
      description:
        "매일 주어지는 미션을 통해 다양한 주제로 글을 작성하고, 당신만의 특별한 이야기를 만들어보세요.",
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
          <p className={styles.p}>장필</p>
          <p className={styles.p}>미션을 통해 완성하는 나만의 글</p>
        </div>

        <div className={styles.div1}>
          <p className={styles.p}>당신의 글에 도전과 창의력을 불어넣으세요.</p>
          <p className={styles.p}>
            제시된 미션을 수행하며 특별한 이야기를 만들어갑니다.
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
          <Card
            key={index}
            text={card.text}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
};

export default IntroSectionLong;
