// src/components/IntroSectionLong.js
import React from "react";
import styles from "../styles/IntroSectionLong.module.css";
import Card from "../Card";

const IntroSectionLong = () => {
  const cardData = [
    {
      text: "기능1",
      title: "1개의 주제",
      description: "랜덤으로 발생하는 1개의 주제에 대해서 글을 쓰세요!",
    },
    {
      text: "기능2",
      title: "앞 뒤가 똑같은 장필!",
      description: "랜덤으로 발생하는 1개의 주제에 대해서 글을 쓰세요!",
    },
    {
      text: "기능3",
      title: "나만의 새로운 스토리",
      description: "랜덤으로 발생하는 1개의 주제에 대해서 글을 쓰세요!",
    },
  ];

  return (
    <div className={styles.cardlarge3}>
      <div className={styles.rectangleParent}>
        <img className={styles.groupChild} alt="" src="/longmainimg.jpg" />
        <div className={styles.groupItem} />
      </div>

      <div className={styles.frameParent}>
        <div className={styles.parent}>
          <div className={styles.div}>
            <p className={styles.p}>장필</p>
            <p className={styles.p}>한가지 주제</p>
          </div>
          <div className={styles.div1}>
            <p className={styles.p}>나만의 글쓰기 작가들을 위한 공간입니다.</p>
            <p className={styles.p}>장필을 시작하세요.</p>
          </div>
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
