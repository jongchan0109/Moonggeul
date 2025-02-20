import React, { useState, useEffect, useRef } from "react";
import { TextField, Typography, Button, Box } from "@mui/material";
import axios from "axios";
import html2canvas from "html2canvas";
import LoadingPage from "../components/Loading";
import { useNavigate } from "react-router-dom";

const TodayDanpil = ({ text, setText, MAX_CHARS, previewRef }) => {
  const navigate = useNavigate();
  const [keywords, setKeywords] = useState([]);
  const [activeKeywords, setActiveKeywords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const typingTimer = useRef(null);
  const accessToken = localStorage.getItem("access_token");

  // 키워드 불러오기 (페이지 로드 시)
  useEffect(() => {
    const fetchKeywords = async () => {
      try {
        const response = await axios.get(
          "https://i12b206.p.ssafy.io/api/v1/keywords",
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
        if (response.data && response.data.success) {
          setKeywords(response.data.data.map((item) => item.word));
        }
      } catch (error) {
        console.error("Failed to fetch keywords", error);
      } finally {
        setLoading(false);
      }
    };
    fetchKeywords();
  }, [accessToken]);

  // 글 작성 중 5초마다 활성 키워드 확인 API 요청
  useEffect(() => {
    if (typingTimer.current) clearTimeout(typingTimer.current);

    typingTimer.current = setTimeout(async () => {
      if (text.trim().length === 0) return;
      try {
        const response = await axios.post(
          "https://i12b206.p.ssafy.io/api/v1/short-essays/check",
          {
            currentKeywords: keywords,
            content: text,
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (response.data && response.data.success) {
          setActiveKeywords(response.data.data.validKeywords);
        }
      } catch (error) {
        console.error("Failed to validate keywords", error);
      }
    }, 1000);

    return () => {
      if (typingTimer.current) {
        clearTimeout(typingTimer.current);
      }
    };
  }, [text, keywords, accessToken]);

  const handleExport = async () => {
    if (!previewRef.current || exporting) return;

    setExporting(true);
    try {
      // 프리뷰 영역을 이미지로 캡처
      const canvas = await html2canvas(previewRef.current, {
        useCORS: true,
        allowTaint: false,
        scale: 2, // 더 선명한 이미지를 위해
      });

      // Canvas를 Blob으로 변환
      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 0.95);
      });
      // File 객체 생성
      const file = new File([blob], "preview.jpg", { type: "image/jpeg" });

      // FormData에 'file' 키로 추가
      const formData = new FormData();
      formData.append("file", file);

      // 이미지 업로드 API 호출 (이미지 업로드 엔드포인트로 수정 필요)
      const uploadResponse = await axios.post(
        "https://i12b206.p.ssafy.io/api/v1/images/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      // short-essays API 호출
      await axios.post(
        "https://i12b206.p.ssafy.io/api/v1/short-essays",
        {
          content: text,
          imgUrl: uploadResponse.data.data.imageUrl, // 업로드된 이미지 URL
          keywords: keywords,
          currentKeywords: activeKeywords,
        },
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      navigate("/short-essay");
      // 성공 메시지 또는 리다이렉션 처리
      alert("성공적으로 저장되었습니다!");
    } catch (error) {
      console.error("Export failed:", error);
      alert("내보내기에 실패했습니다.");
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return <LoadingPage />;
  }

  return (
    <Box
      sx={{
        backgroundColor: "transparent",
        padding: 4,
        borderRadius: 2,
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <div style={{ width: "100%", justifyItems: "left" }}>
        <Typography
          variant="h5"
          sx={{ marginBottom: 1, fontWeight: "bold", marginLeft: 2 }}
        >
          오늘의 단필
        </Typography>
        <Typography
          variant="subtitle1"
          color="textSecondary"
          sx={{ marginLeft: 2, marginBottom: 2 }}
        >
          {keywords.map((kw, idx) => (
            <span
              key={idx}
              style={{
                color: activeKeywords.includes(kw) ? "#2196f3" : "#9e9e9e",
                marginRight: 8,
                fontWeight: "bold",
              }}
            >
              #{kw}
            </span>
          ))}{" "}
          로 단필을 완성해보세요!
        </Typography>
      </div>

      <Box
        sx={{
          // backgroundColor: "white",
          padding: 2,
          borderRadius: 2,
          border: "1px solid #ddd",
          minHeight: "200px",
        }}
      >
        <TextField
          fullWidth
          multiline
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          inputProps={{ maxLength: MAX_CHARS }}
          variant="standard"
          sx={{ border: "none", outline: "none", fontSize: "16px" }}
          placeholder="여기에 글을 작성하세요..."
        />
        <Typography
          align="right"
          variant="body2"
          color="textSecondary"
          sx={{ marginTop: 1 }}
        >
          {text.length} / {MAX_CHARS}자
        </Typography>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end", marginTop: 2 }}>
        <Button
          onClick={handleExport}
          disabled={exporting}
          sx={{
            color: "black",
            textTransform: "none",
            opacity: exporting ? 0.7 : 1,
          }}
        >
          {exporting ? "내보내는 중..." : "내보내기"}
        </Button>
      </Box>
    </Box>
  );
};

export default TodayDanpil;
