import React from "react";
import axios from "axios";
import "../styles/Login.css"; // 스타일 파일 경로
import moonggeul from "../assets/moonggeul.png";
import moonggeullogo2 from "../assets/moonggeullogo2.png";

const Login = () => {
  const handleGoogleLogin = async () => {
    try {
      // 로컬 저장소에 Google 상태값 저장
      localStorage.setItem("provider", "GOOGLE");
      console.log("provider (GOOGLE):", localStorage.getItem("provider"));

      // 백엔드에서 구글 인증 URL 가져오기
      const response = await axios.get(
        "https://i12b206.p.ssafy.io/api/v1/credentials/oauth/link/google"
      );
      const googleAuthUrl = response.data.data.link; // 백엔드가 반환하는 인증 URL
      window.location.href = googleAuthUrl; // 해당 URL로 리다이렉션
    } catch (error) {
      console.error("구글 로그인 요청 실패:", error);
    }
  };

  const handleKakaoLogin = async () => {
    try {
      // 로컬 저장소에 Kakao 상태값 저장
      localStorage.setItem("provider", "KAKAO");
      console.log("provider (KAKAO):", localStorage.getItem("provider"));

      // 백엔드에서 카카오 인증 URL 가져오기
      const response = await axios.get(
        "https://i12b206.p.ssafy.io/api/v1/credentials/oauth/link/kakao"
      );
      const kakaoAuthUrl = response.data.data.link; // 백엔드가 반환하는 인증 URL
      window.location.href = kakaoAuthUrl; // 해당 URL로 리다이렉션
    } catch (error) {
      console.error("카카오 로그인 요청 실패:", error);
    }
  };

  return (
    <div className="login-container">
      {/* 캐릭터 이미지 */}
      <div className="login-logo">
        <img src={moonggeul} alt="Moonggeul Character" />
        {/* 로고 이미지 */}
        <img
          className="login-title"
          src={moonggeullogo2}
          alt="Moonggeul Logo"
        />
      </div>

      <div className="login-buttons">
        {/* 구글 로그인 버튼 */}
        <button className="google-login" onClick={handleGoogleLogin}></button>
        {/* 카카오 로그인 버튼 */}
        <button className="kakao-login" onClick={handleKakaoLogin}></button>
      </div>
      <p className="login-footer">
        By continuing, you agree to Moongeul's Terms of Service and acknowledge
        Moongeul's Privacy Policy.
      </p>
    </div>
  );
};

export default Login;
