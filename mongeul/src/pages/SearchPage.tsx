import React from "react";
import { Box, Typography, Tabs, Tab } from "@mui/material";
import { useSearchParams } from "react-router-dom";
import UserSearchResults from "../components/Search/UserSearchResults";
// 필요시 다른 탭 컴포넌트도 import
// import ShortEssayResults from "../components/Search/ShortEssayResults";
// import LongEssayResults from "../components/Search/LongEssayResults";
// import PenEssayResults from "../components/Search/PenEssayResults";

type TabValue = "user" | "short" | "long" | "pen";

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const queryNickname = searchParams.get("nickname") || "";
  const [activeTab, setActiveTab] = React.useState<TabValue>("user");

  const handleTabChange = (event: React.SyntheticEvent, newValue: TabValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* 상단 제목 */}
      <Typography variant="h4" gutterBottom>
        검색 결과
      </Typography>

      {/* 검색어 안내 */}
      {queryNickname ? (
        <Typography variant="body1" color="text.secondary" gutterBottom>
          "{queryNickname}"에 대한 검색 결과
        </Typography>
      ) : (
        <Typography variant="body1" color="text.secondary" gutterBottom>
          검색어가 없습니다.
        </Typography>
      )}

      {/* 탭 영역 */}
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

      {/* 탭에 따른 내용 */}
      <Box sx={{ mt: 2 }}>
        {activeTab === "user" && (
          <UserSearchResults searchTerm={queryNickname} />
        )}
        {/*
          필요한 경우 다른 탭 컴포넌트를 아래와 같이 연결하세요.
          {activeTab === "short" && <ShortEssayResults searchTerm={queryNickname} />}
          {activeTab === "long" && <LongEssayResults searchTerm={queryNickname} />}
          {activeTab === "pen" && <PenEssayResults searchTerm={queryNickname} />}
        */}
      </Box>
    </Box>
  );
};

export default SearchPage;
