import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  matchPath,
} from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import MyPage from "./pages/MyPage";
import OtherUserPage from "./pages/OtherUserPage";
import LongEssayWritingPage from "./pages/LongEssayWritingPage";
import MainPage from "./pages/MainPage";
import LongEssayPage from "./pages/LongEssayPage";
import ShortEssayPage from "./pages/ShortEssayPage";
import Login from "./pages/Login";
import AuthCallback from "./hooks/AuthCallback";
import SearchPage from "./pages/SearchPage";
import { Search } from "lucide-react";
import ShortEssayWritingPage from "./pages/ShortEssayWritingPage";
import NovelPage from "./pages/NovelPage";
import ProtectedRoute from "./components/ProtectedRoute";
import LongEssayReading from "./components/LongEssay/LongEssayReading";
import NovelReading from "./components/Novel/NovelReading";
import NovelCurrent from "./components/Novel/NovelReadingCurrent";
import ScrollToTopButton from "./components/ScrollToTopButton";

const App = () => {
  const location = useLocation();
  const hideNavbarPaths = [
    "/long-essay/writing",
    "/long-essay/reading/:longEssayId",
  ];
  const shouldHideNavbar = hideNavbarPaths.some((path) =>
    matchPath(path, location.pathname)
  );
  return (
    <div className="App">
      {!shouldHideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/authCallback" element={<AuthCallback />} />
        <Route
          path="/long-essay/reading/:longEssayId"
          element={<LongEssayReading />}
        />
        <Route element={<ProtectedRoute />}>
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/other-user/:userId" element={<OtherUserPage />} />
          <Route path="/short-essay/" element={<ShortEssayPage />} />
          <Route path="/long-essay/" element={<LongEssayPage />} />
          <Route
            path="/long-essay/writing"
            element={<LongEssayWritingPage />}
          />
          <Route path="/novel/" element={<NovelPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route
            path="/short-essay/writing"
            element={<ShortEssayWritingPage />}
          />
          <Route path="/novel/reading/:novelId" element={<NovelReading />} />
          <Route
            path="/long-essay/reading/:longEssayId"
            element={<LongEssayReading />}
          />
          <Route path="/novel/current" element={<NovelCurrent />} />
        </Route>
      </Routes>
    </div>
  );
};

export default () => (
  <BrowserRouter>
    <App />
    <ScrollToTopButton />
  </BrowserRouter>
);
