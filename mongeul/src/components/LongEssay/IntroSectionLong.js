// src/components/IntroSectionLong.js
import React from "react";
import styles from "../../styles/IntroSectionLong.module.css";
import Card from "../Card";
import longImg from "../../assets/longimg.jpg";

const IntroSectionLong = () => {
  const cardData = [
    {
      text: "기능1",
      title: "1개의 주제",
      description:
        "매일 새로운 랜덤 주제로 글을 작성해보세요. 다양한 생각과 창의력을 키울 수 있습니다.",
    },
    {
      text: "기능2",
      title: "앞 뒤가 똑같은 장필!",
      description:
        "첫 문장과 마지막 문장이 연결되는 독창적인 글을 작성해보세요. 특별한 글쓰기 경험을 제공합니다.",
    },
    {
      text: "기능3",
      title: "나만의 새로운 스토리",
      description:
        "랜덤 주제를 나만의 방식으로 풀어가며 새로운 이야기를 만들어보세요!",
    },
  ];

  return (
    <div className={styles.cardlarge3}>
      <div className={styles.rectangleParent}>
        <img className={styles.groupChild} alt="" src={longImg} />
        <div className={styles.groupItem} />
      </div>

      <div className={styles.frameParent}>
        <div className={styles.div}>
          <p className={styles.p}>장필</p>
          <p className={styles.p}>한 가지 주제로 나만의 글을 시작</p>
        </div>
        <div className={styles.div1}>
          <p className={styles.p}>당신만의 글이, 특별한 이야기가 됩니다.</p>
          <p className={styles.p}>지금 바로 시작해보세요.</p>
        </div>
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
