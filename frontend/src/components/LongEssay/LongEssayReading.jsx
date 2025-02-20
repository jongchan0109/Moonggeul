import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
// 댓글 팝업 컴포넌트 import
import CommentPopup from "../common/comments/CommentPopup"; // 경로는 상황에 맞게 수정

export default function GridTextLayout() {
  const { longEssayId } = useParams();
  const navigate = useNavigate();

  // 상태값
  const [essay, setEssay] = useState(null);
  const [myUser, setMyUser] = useState(null);
  const [error, setError] = useState(null);

  // 레이아웃 관련 상태
  const columnsPerPage = 2;
  const [totalColumns, setTotalColumns] = useState(30);
  const [loading, setLoading] = useState(true);
  const totalPages = totalColumns / columnsPerPage;

  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [page, setPage] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  // 다크모드
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // 댓글 팝업 열림/닫힘 상태
  const [commentPopupOpen, setCommentPopupOpen] = useState(false);

  // 1) 내 정보 가져오기
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return; // 토큰이 없으면 호출 안 함

    axios
      .get("https://i12b206.p.ssafy.io/api/v1/users/my", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.success) {
          setMyUser(res.data.data);
        } else {
          setError("내 정보를 가져오는 데 실패했습니다.");
        }
      })
      .catch((err) => {
        console.error(err);
        setError("내 정보를 가져오는 데 실패했습니다.");
      });
  }, []);

  // 2) 에세이 상세 정보 가져오기
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    axios
      .get(`https://i12b206.p.ssafy.io/api/v1/essays/${longEssayId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        const data = response.data;
        if (data.success) {
          setEssay(data.data);
        } else {
          setError("에세이 정보를 가져오는 데 실패했습니다.");
        }
      })
      .catch((err) => {
        console.error(err);
        setError("에세이 정보를 가져오는 데 실패했습니다.");
      });
  }, [longEssayId]);

  // 레이아웃 관련 설정
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
      setLoading(true);
      setTotalColumns(30);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 텍스트 높이를 측정하여 totalColumns 조절
  useEffect(() => {
    if (loading && containerRef.current && textRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      textRef.current.style.columnCount = totalColumns;
      const currentHeight = textRef.current.clientHeight;

      if (currentHeight >= containerHeight) {
        setTotalColumns((prev) => Math.max(prev + 2, 1));
        setLoading(false);
      } else if (totalColumns > 2) {
        const timer = setTimeout(() => {
          setTotalColumns((prev) => Math.max(prev - 2, 1));
        }, 200);
        return () => clearTimeout(timer);
      } else {
        setLoading(false);
      }
    }
  }, [totalColumns, loading]);

  // 스크롤 이동 시 페이지 업데이트
  const handleScroll = () => {
    if (containerRef.current) {
      const newPage = Math.round(containerRef.current.scrollLeft / containerWidth);
      setPage(newPage);
    }
  };

  // 페이지 이동
  const goToPage = (newPage) => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: containerWidth * newPage,
        behavior: "smooth",
      });
      setPage(newPage);
    }
  };

  // 프로필 이미지 클릭 시 이동
  const handleProfileClick = () => {
    if (!essay || !essay.hostInfo) return;
    // 에세이 작성자와 내 userId 비교
    if (myUser && myUser.userId === essay.hostInfo.userId) {
      navigate("/mypage");
    } else {
      navigate(`/other-user/${essay.hostInfo.userId}`);
    }
  };

  // 프로필 이미지
  const defaultAvatar = "https://picsum.photos/200";
  const profileImgUrl = essay?.hostInfo?.profilePath || defaultAvatar;

  // 실제 글 내용 (API 결과가 없으면 임시 텍스트)
  const displayContent = essay
    ? essay.content
    : `임시 로딩용 텍스트입니다. API로부터 데이터를 받아오기 전까지 보여줄 임시 내용...`.repeat(6);

  return (
    <div
      style={{
        position: "relative",
        padding: "2vh 2vw",
        backgroundColor: darkMode ? "#1e1e1e" : "#fafafa",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
      }}
    >
      {/* 로딩 오버레이 */}
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(255,255,255,0.7)",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Loading...
        </div>
      )}

      {/* 헤더 영역 */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: "1rem",
          borderBottom: darkMode ? "1px solid #444" : "1px solid #ccc",
          paddingBottom: "0.5rem",
        }}
      >
        {/* 뒤로가기 버튼 */}
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "none",
            border: "none",
            fontSize: "1.2rem",
            cursor: "pointer",
            marginRight: "0.5rem",
          }}
        >
          &lt;
        </button>
        {/* 제목 */}
        <h2 style={{ margin: 0, fontSize: "1.2rem" }}>{essay ? essay.title : "Loading..."}</h2>
        {/* 오른쪽 프로필 (flex-grow로 공간 확보 후 오른쪽 정렬) */}
        <div style={{ marginLeft: "auto" }}>
          <img
            src={profileImgUrl}
            alt="Profile"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              objectFit: "cover",
              cursor: "pointer",
            }}
            onClick={handleProfileClick}
          />
        </div>
      </header>

      {error && <div style={{ color: "red" }}>{error}</div>}

      {/* 텍스트 컨텐츠 영역 */}
      <div style={{ position: "relative" }}>
        {/* 좌측 내비게이션 버튼 */}
        <button
          onClick={() => goToPage(Math.max(page - 1, 0))}
          disabled={page === 0}
          style={{
            position: "absolute",
            top: "50%",
            left: "0",
            transform: "translate(-50%, -50%)",
            zIndex: 5,
            background: darkMode ? "rgba(100,100,100,0.5)" : "rgba(0,0,0,0.5)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
          }}
        >
          {"<<"}
        </button>

        {/* 우측 내비게이션 버튼 */}
        <button
          onClick={() => goToPage(Math.min(page + 1, totalPages - 1))}
          disabled={page >= totalPages - 1}
          style={{
            position: "absolute",
            top: "50%",
            right: "0",
            transform: "translate(50%, -50%)",
            zIndex: 5,
            background: darkMode ? "rgba(100,100,100,0.5)" : "rgba(0,0,0,0.5)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            cursor: "pointer",
          }}
        >
          {">>"}
        </button>

        {/* 컨텐츠 스크롤 영역 */}
        <div
          className="containerClass"
          ref={containerRef}
          onScroll={handleScroll}
          style={{
            width: "100%",
            height: "calc(100vh - 30vh)",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            marginBottom: "1rem",
            backgroundColor: darkMode ? "#1e1e1e" : "#fff",
            color: darkMode ? "#ffffff" : "#000000",
            border: darkMode ? "1px solid #444" : "1px solid #ccc",
            borderRadius: "8px",
            padding: "1rem",
          }}
        >
          <div
            className="textClass"
            ref={textRef}
            style={{
              columnCount: totalColumns,
              columnGap: "2vw",
              fontSize: "1rem", // 글자크기 조금 줄임
              lineHeight: "1.6", // 줄 간격
              scrollSnapAlign: "start",
              width: `${totalPages * 100}%`,
              textAlign: "justify",
            }}
          >
            {displayContent}
          </div>
        </div>
      </div>

      {/* 하단 구분선 */}
      <hr style={{ border: darkMode ? "1px solid #444" : "1px solid #ccc" }} />

      {/* 페이지 네비게이션 정보 */}
      <div
        style={{
          marginTop: "0.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* 페이지 표시 */}
        <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
          Page {page + 1} / {totalPages}
        </span>

        {/* 오른쪽 버튼들 */}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {/* 다크모드 버튼 */}
          <button
            onClick={toggleDarkMode}
            style={{
              background: "none",
              border: darkMode ? "1px solid #fff" : "1px solid #000",
              color: darkMode ? "#fff" : "#000",
              borderRadius: "4px",
              padding: "0.3rem 0.6rem",
              cursor: "pointer",
            }}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {/* 댓글 팝업 열기 버튼 */}
          <button
            onClick={() => setCommentPopupOpen(true)}
            style={{
              background: "none",
              border: darkMode ? "1px solid #fff" : "1px solid #000",
              color: darkMode ? "#fff" : "#000",
              borderRadius: "4px",
              padding: "0.3rem 0.6rem",
              cursor: "pointer",
            }}
          >
            댓글
          </button>
        </div>
      </div>

      {/* 댓글 팝업 (CommentPopup) */}
      <CommentPopup
        isOpen={commentPopupOpen}
        onClose={() => setCommentPopupOpen(false)}
        essayId={essay?.essayId || 0}
      />
    </div>
  );
}
