// src/components/UserSearchResults.tsx
import React, { useEffect, useState } from "react";
import { Box, CircularProgress, Typography, Pagination } from "@mui/material";
import { Link } from "react-router-dom";
import axios from "axios";

interface UserData {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
}

interface ApiResponse {
  status: number;
  data: {
    content: UserData[];
    empty: boolean;
    first: boolean;
    last: boolean;
    number: number;
    numberOfElements: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
  success: boolean;
  timeStamp: string;
}

interface UserSearchResultsProps {
  searchTerm: string;
}

const UserSearchResults: React.FC<UserSearchResultsProps> = ({
  searchTerm,
}) => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const size = 10; // 페이지당 10개씩

  // 검색어 변경 시 상태 초기화
  useEffect(() => {
    setUsers([]);
    setPage(0);
    setTotalPages(0);
  }, [searchTerm]);

  useEffect(() => {
    if (!searchTerm) return;
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get<ApiResponse>(
          `https://i12b206.p.ssafy.io/api/v1/users`,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
            params: {
              nickname: searchTerm,
              page: page,
              size: size,
            },
          }
        );
        if (response.status === 200 && response.data.success) {
          setUsers(response.data.data.content);
          setTotalPages(response.data.data.totalPages);
        }
      } catch (err: any) {
        console.error("API 호출 에러:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [searchTerm, page]);

  const handlePageChange = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value - 1); // Pagination은 1부터 시작하므로 내부 상태는 0부터
  };

  if (!searchTerm) return <Typography>검색어를 입력하세요.</Typography>;
  if (error) return <Typography color="error">에러: {error}</Typography>;
  if (!loading && users.length === 0)
    return <Typography>찾는 데이터가 없습니다.</Typography>;

  return (
    <Box mt={4}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)", // 한 줄에 5개씩 배치
          gap: "16px",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        {users.map((user, index) => (
          <Box
            key={`${user.userId}-${index}`}
            sx={{
              width: "160px",
              height: "210px", // 고정 높이
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "30px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {user.profileImgUrl ? (
              <Link to={`/other-user/${user.userId}`}>
                <img
                  src={user.profileImgUrl}
                  alt="프로필"
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    margin: "0 auto 8px",
                  }}
                />
              </Link>
            ) : (
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "#eee",
                  margin: "0 auto 8px",
                }}
              />
            )}
            <Typography variant="body1" sx={{ fontWeight: "bold" }}>
              {user.nickname}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontSize: "0.9rem", color: "#666" }}
            >
              {user.biography ?? "소개가 없습니다."}
            </Typography>
          </Box>
        ))}
      </Box>
      {loading && (
        <Box display="flex" justifyContent="center" mt={2}>
          <CircularProgress />
        </Box>
      )}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={2}>
          <Pagination
            count={totalPages}
            page={page + 1}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
};

export default UserSearchResults;
