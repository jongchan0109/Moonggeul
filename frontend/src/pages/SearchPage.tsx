import React from "react";
import { Box, Typography, Tabs, Tab } from "@mui/material";
import { useSearchParams, useNavigate } from "react-router-dom";
import UserSearchResults from "../components/Search/UserSearchResults";
import ShortEssayResults from "../components/Search/ShortEssayResults";
import LongEssayResults from "../components/Search/LongEssayResults";
import NovelEssayResults from "../components/Search/NovelEssayResults";

type TabValue = "user" | "short" | "long" | "pen";

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryNickname = searchParams.get("nickname") || "";
  const queryTab = (searchParams.get("tab") as TabValue) || "user";

  // 탭 초기값을 URL의 tab 파라미터로 설정
  const [activeTab, setActiveTab] = React.useState<TabValue>(queryTab);

  const handleTabChange = (event: React.SyntheticEvent, newValue: TabValue) => {
    setActiveTab(newValue);
    // 탭 전환 시 URL에 nickname과 tab 파라미터를 업데이트
    navigate(
      `/search?nickname=${encodeURIComponent(queryNickname)}&tab=${newValue}`
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 상단 제목 */}
      <Typography variant="h4" fontWeight="bold" mt={5}>
        검색 결과
      </Typography>

      {/* 검색어 안내 */}
      {queryNickname ? (
        <Typography variant="subtitle1" color="textSecondary" mt={2}>
          "<b>{queryNickname}</b>"에 대한 검색 결과
        </Typography>
      ) : (
        <Typography variant="subtitle1" color="textSecondary" mt={2}>
          검색어가 없습니다.
        </Typography>
      )}

      {/* 탭 영역 및 결과 - 내용 영역을 왼쪽 정렬 */}
      <Box sx={{ mt: 2, px: 10, minHeight: "600px", textAlign: "left" }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          textColor="inherit"
          indicatorColor="primary"
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Tab label="작가" value="user" />
          <Tab label="단필" value="short" />
          <Tab label="장필" value="long" />
          <Tab label="연필" value="pen" />
        </Tabs>

        {activeTab === "user" && (
          <UserSearchResults searchTerm={queryNickname} />
        )}
        {activeTab === "short" && (
          <ShortEssayResults searchKeyword={queryNickname} />
        )}
        {activeTab === "long" && (
          <LongEssayResults searchWord={queryNickname} />
        )}
        {activeTab === "pen" && <NovelEssayResults word={queryNickname} />}
      </Box>
    </Box>
  );
};

export default SearchPage;
