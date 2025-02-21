import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button, Typography, Box } from "@mui/material";
import moonggeul from "../assets/moonggeul.png";

const IntroSection = () => {
  // 타이핑 효과를 낼 키워드와 예시 문장들
  const keywords = ["#추억", "#사랑", "#일상"];
  const sampleSentences = [
    "추억을 통해 나는 너랑 이어진다. 어제의 내가 오늘인 것처럼.",
    "사랑은 마음의 불꽃처럼 서로를 밝혀준다.",
    "일상의 작은 순간들이 모여 인생을 완성한다.",
  ];

  // 단계(phase) 상태: 0 = 키워드 타이핑, 1 = 예시 문장 타이핑, 2 = 전환 대기
  const [phase, setPhase] = useState(0);
  // 현재 키워드의 글자 인덱스
  const [keywordCharIndex, setKeywordCharIndex] = useState(0);
  // 현재 예시 문장의 글자 인덱스
  const [sentenceCharIndex, setSentenceCharIndex] = useState(0);
  // 현재 키워드/문장 인덱스
  const [wordIndex, setWordIndex] = useState(0);

  // 속도 설정 (ms)
  const TYPING_SPEED = 150;
  const PAUSE_MS = 1000;

  // 현재 키워드와 예시 문장 텍스트
  const typedKeyword = keywords[wordIndex].slice(0, keywordCharIndex);
  const typedSentence = sampleSentences[wordIndex].slice(0, sentenceCharIndex);

  useEffect(() => {
    let timer;
    if (phase === 0) {
      // Phase 0: 키워드 타이핑
      if (keywordCharIndex < keywords[wordIndex].length) {
        timer = setTimeout(() => {
          setKeywordCharIndex(keywordCharIndex + 1);
        }, TYPING_SPEED);
      } else {
        timer = setTimeout(() => {
          setPhase(1);
        }, PAUSE_MS);
      }
    } else if (phase === 1) {
      // Phase 1: 예시 문장 타이핑
      if (sentenceCharIndex < sampleSentences[wordIndex].length) {
        timer = setTimeout(() => {
          setSentenceCharIndex(sentenceCharIndex + 1);
        }, TYPING_SPEED);
      } else {
        timer = setTimeout(() => {
          setPhase(2);
        }, PAUSE_MS);
      }
    } else if (phase === 2) {
      // Phase 2: 다음 키워드로 전환 (초기화)
      timer = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % keywords.length);
        setKeywordCharIndex(0);
        setSentenceCharIndex(0);
        setPhase(0);
      }, PAUSE_MS);
    }
    return () => clearTimeout(timer);
  }, [
    phase,
    keywordCharIndex,
    sentenceCharIndex,
    wordIndex,
    keywords,
    sampleSentences,
  ]);

  return (
    <div
      style={{
        padding: "0px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(to bottom, #fdf6e3, #fff)",
        borderRadius: "10px",
      }}
    >
      {/* 커서 애니메이션 CSS */}
      <style>
        {`
          @keyframes blink {
            0% { opacity: 1; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }
          .cursor {
            border-left: 1px solid #999;
            margin-left: 2px;
            animation: blink 1s step-start infinite;
          }
        `}
      </style>

      {/* 텍스트 영역 */}
      <Box sx={{ flex: 1, pr: 4, pl: 4, pt: 4, pb: 4 }}>
        <Typography variant="h4" fontWeight="bold" color="#333" gutterBottom>
          단필 : 짧은 글
        </Typography>

        <div style={{ minHeight: "60px" }}>
          {/* 키워드 타이핑 효과 */}
          <Typography variant="subtitle1" color="textSecondary" mt={2}>
            키워드를 활용하여 쉽게 글을 시작하다:{" "}
            <span style={{ fontWeight: "bold", color: "#5092c1" }}>
              {typedKeyword}
              {phase === 0 && <span className="cursor"></span>}
            </span>
          </Typography>

          {/* 예시 문장 타이핑 효과 */}
          <Typography
            variant="body2"
            color="#666"
            sx={{ mt: 1, fontStyle: "italic" }}
          >
            {typedSentence}
            {phase === 1 && <span className="cursor"></span>}
          </Typography>
        </div>
        <Typography variant="body1" color="#444" gutterBottom mt={5}>
          바쁜 일상 속에서 감성을 기록할 수 있는 간결한 글쓰기 공간입니다.
        </Typography>
        <Typography variant="body1" color="#444" gutterBottom>
          간단한 키워드 선택으로 당신만의 이야기를 담아보세요.
        </Typography>
        <Link to={`/short-essay/writing`}>
          <Button variant="outlined" sx={{ mt: 2 }}>
            단필 참여하기 →
          </Button>
        </Link>
      </Box>

      {/* 이미지 영역 */}
      <Box sx={{ flexShrink: 0 }}>
        <img
          src={moonggeul}
          alt="단필 이미지"
          style={{
            width: "450px",
            height: "400px",
            margin: "20px 100px 0px",
            borderRadius: "10px",
            objectFit: "cover",
          }}
        />
      </Box>
    </div>
  );
};

export default IntroSection;
