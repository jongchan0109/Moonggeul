import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("idToken"); // 백엔드가 `?token=...` 형태로 전달한다고 가정

    if (token) {
      localStorage.setItem("access_token", token);
      navigate("/dashboard"); // 로그인 성공 후 대시보드로 이동
    } else {
      setError("토큰을 받지 못했습니다.");
//      navigate("/login"); // 실패 시 로그인 페이지로 이동
    }

    setLoading(false);
  }, [navigate]);

  if (loading) {
    return <div>로그인 처리 중...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return null;
};

export default AuthCallback;