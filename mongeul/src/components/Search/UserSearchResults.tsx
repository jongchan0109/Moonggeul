import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";

// 사용자 데이터 인터페이스 정의
interface UserData {
  userId: number;
  nickname: string;
  profileImgUrl: string | null;
  biography: string | null;
}

// API 응답 인터페이스 정의
interface ApiResponse {
  status: number;
  data: {
    content: UserData[]; // 사용자 목록
    empty: boolean; // 데이터가 비어있는지 여부
    first: boolean; // 첫 번째 페이지 여부
    last: boolean; // 마지막 페이지 여부
    number: number; // 현재 페이지 번호
    numberOfElements: number; // 현재 페이지의 요소 개수
    size: number; // 요청한 페이지 사이즈
  };
  success: boolean; // 성공 여부
  timeStamp: string; // 타임스탬프
}

// 컴포넌트 props 인터페이스 정의 (검색어 전달)
interface UserSearchResultsProps {
  searchTerm: string;
}

const UserSearchResults: React.FC<UserSearchResultsProps> = ({
  searchTerm,
}) => {
  // 상태: 사용자 데이터 배열, 현재 페이지, 로딩 여부, 에러 메시지, 추가 데이터 존재 여부
  const [users, setUsers] = useState<UserData[]>([]);
  const [page, setPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);

  // API 요청 중복을 방지하기 위한 ref (요청이 진행 중인지 여부)
  const isRequestInProgress = useRef<boolean>(false);

  // 검색어가 변경되면 기존 데이터 및 페이지 상태 초기화
  useEffect(() => {
    setUsers([]); // 이전에 불러온 사용자 데이터 초기화
    setPage(0); // 페이지 번호 0으로 초기화
    setHasMore(true); // 더 불러올 데이터가 있다고 가정
  }, [searchTerm]);

  // API 호출: 검색어(searchTerm)나 페이지(page)가 변경될 때마다 호출
  useEffect(() => {
    if (!searchTerm) return; // 검색어가 없으면 실행하지 않음

    const fetchUsers = async () => {
      // 중복 요청 방지: 이미 요청 중이면 건너뜀
      if (isRequestInProgress.current) return;

      try {
        setLoading(true);
        setError(null);
        isRequestInProgress.current = true; // 요청 시작 표시

        // API 호출
        const response = await axios.get<ApiResponse>(
          `https://i12b206.p.ssafy.io/api/v1/users`,
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("access_token")}`,
            },
            params: {
              nickname: searchTerm, // 검색어 전달
              page, // 현재 페이지 번호 전달
              size: 8, // 페이지당 8개 데이터 요청
            },
          }
        );

        console.log("API Response:", response.data);

        if (response.status === 200 && response.data.success) {
          // 받아온 데이터를 기존 사용자 데이터 배열에 누적
          setUsers((prev) => [...prev, ...response.data.data.content]);
          // 응답의 last 값이 true이면 더 이상 데이터가 없음
          if (response.data.data.last) {
            setHasMore(false);
          }
        }
      } catch (err: any) {
        console.error("API 호출 에러:", err);
        setError(err.message);
      } finally {
        setLoading(false);
        isRequestInProgress.current = false; // 요청 종료 표시
      }
    };

    fetchUsers();
  }, [searchTerm, page]);

  // 무한 스크롤을 위한 sentinel 요소 참조
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // IntersectionObserver 콜백: sentinel 요소가 화면에 나타나면 페이지 증가
  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      // 조건: sentinel이 보이고, 추가 데이터가 남아 있으며, 로딩 중이 아니고, 요청 중이 아닐 때
      if (
        entry.isIntersecting &&
        hasMore &&
        !loading &&
        !isRequestInProgress.current
      ) {
        setPage((prev) => prev + 1);
      }
    },
    [hasMore, loading]
  );

  // sentinel 요소에 대해 IntersectionObserver를 설정
  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    if (sentinelRef.current) {
      observer = new IntersectionObserver(handleIntersection, {
        root: null, // 브라우저 viewport를 루트로 사용
        rootMargin: "200px", // 200px 여유를 두고 미리 로드
        threshold: 0, // 요소가 0% 보여도 트리거
      });
      observer.observe(sentinelRef.current);
    }
    return () => {
      if (observer) observer.disconnect();
    };
  }, [handleIntersection]);

  // 검색어가 없으면 안내 문구 표시
  if (!searchTerm) return <div>검색어를 입력하세요.</div>;
  // 에러가 발생하면 에러 메시지 표시
  if (error) return <div>에러가 발생했습니다: {error}</div>;
  // 로딩 중이 아니고 사용자 데이터가 전혀 없으면 "찾는 데이터가 없습니다." 표시
  if (!loading && users.length === 0) {
    return <div>찾는 데이터가 없습니다.</div>;
  }

  return (
    <>
      {/* 사용자 결과 목록 */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {users.map((user, index) => {
          // 콘텐츠 구성: 프로필 이미지, 닉네임, 소개
          const content = (
            <>
              {user.profileImgUrl ? (
                <img
                  src={user.profileImgUrl}
                  alt="프로필"
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "8px",
                  }}
                />
              ) : (
                // 이미지가 없으면 회색 박스 표시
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
              <p style={{ fontWeight: "bold" }}>{user.nickname}</p>
              <p style={{ fontSize: "0.9rem", color: "#666" }}>
                {user.biography ?? "소개가 없습니다."}
              </p>
            </>
          );

          return (
            <div
              key={`${user.userId}-${index}`}
              style={{
                width: "180px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                textAlign: "center",
              }}
            >
              {content}
            </div>
          );
        })}
      </div>

      {/* 무한 스크롤 감시용 sentinel: 추가 데이터가 있을 때만 렌더링 */}
      {hasMore && (
        <div
          ref={sentinelRef}
          style={{ height: "1px", margin: "1px", background: "transparent" }}
        />
      )}

      {/* 로딩 상태 표시 */}
      {loading && <div>로딩 중...</div>}
    </>
  );
};

export default UserSearchResults;
