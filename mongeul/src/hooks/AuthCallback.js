import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NotFound from "../pages/Login";
import Loading from "../components/Loading";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAuthData = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const idToken = urlParams.get("idToken");
        const provider = localStorage.getItem("provider");

        if (!idToken || !provider) {
          throw new Error("토큰을 받지 못했습니다.");
        }

        const response = await axios.get(
          "https://i12b206.p.ssafy.io/api/v1/credentials/oauth/valid/register",
          {
            params: { idToken, provider },
          }
        );

        const isRegistered = response.data.data.isRegistered;
        let tokenResponse;

        if (isRegistered) {
          tokenResponse = await axios.post(
            "https://i12b206.p.ssafy.io/api/v1/credentials/login",
            null,
            {
              params: {
                idToken,
                provider,
              },
            }
          );
        } else {
          tokenResponse = await axios.post(
            "https://i12b206.p.ssafy.io/api/v1/credentials",
            null,
            {
              params: {
                idToken,
                provider,
              },
            }
          );
        }

        const { accessToken, refreshToken } = tokenResponse.data.data;
        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("refresh_token", refreshToken);

        const lastVisitedPage =
          localStorage.getItem("lastVisitedPage") || "/dashboard";
        navigate(lastVisitedPage);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthData();
  }, [navigate]);

  if (loading) return <Loading />;
  if (error) return <NotFound />;

  return null;
};

export default AuthCallback;
