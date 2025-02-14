import React, { useEffect, useState } from "react";
import IntroSectionLong from "../components/LongEssay/IntroSectionLong";
import LongEssayList from "../components/LongEssay/LongEssayList";
import axios from "axios";

const API_URL = "https://i12b206.p.ssafy.io/api/v1/essays";

const LongEssayPage = () => {
  const [essays, setEssays] = useState([]);
  const [page, setPage] = useState(0);
  const size = 4;

  useEffect(() => {
    const fetchEssays = async () => {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          params: { page, size, sort: "latest" },
        });
        if (response.status === 200 && response.data.success) {
          setEssays(response.data.data.content);
        }
        console.log(response.data.data);
      } catch (error) {
        console.error("에세이 데이터 로드 실패:", error);
      }
    };
    fetchEssays();
  }, [page]);

  return (
    <div>
      <IntroSectionLong />
      <LongEssayList essays={essays} setPage={setPage} page={page} />
    </div>
  );
};

export default LongEssayPage;
