// 장필에 소개(IntroSectionLong)에 들어가는 Card
import React from "react";
import styles from "../styles/IntroSectionLong.module.css";

const Card = ({ text, title, description }) => {
  return (
    <div className={styles.card8}>
      {/* 뱃지 영역, 기능 주제ㅡ 설명 */}
      <div className={styles.badge}>{text}</div>
      <div className={styles.startABlog}>{title}</div>
      <div className={styles.anUiuxCaseContainer}>
        <p className={styles.p}>{description}</p>
      </div>
    </div>
  );
};

export default Card;
