import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
// Stomp 연결 예시용 (설치 필요: npm i @stomp/stompjs sockjs-client)
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { ChevronLeft, Book, Moon, Sun } from 'lucide-react';

const NovelReading = (onBack ) => {
  // ----------------------- 상태값들 -----------------------
  // (1) 소설(왼쪽 패널) 관련
  const [title, setTitle] = useState('');
  const [paragraphs, setParagraphs] = useState([]);
  const [uniqueHosts, setUniqueHosts] = useState([]); // 아바타 표시용
  const [currentPage, setCurrentPage] = useState(0);

  // (2) 채팅/오른쪽 패널 관련
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('보기'); // "보기" | "작성"
  const [canWrite, setCanWrite] = useState(false);   // 0~5분 사이에만 작성 탭 활성화
  const [liveContent, setLiveContent] = useState(''); // 실시간 변하는 글 내용
  const [chatMessages, setChatMessages] = useState([]);
  const [newChat, setNewChat] = useState('');

  // (3) WebSocket / STOMP
  const stompClientRef = useRef(null);

  // ----------------------- 페이지네이션 -----------------------
  const paragraphsPerPage = 2;
  const totalPages = Math.ceil(paragraphs.length / paragraphsPerPage);

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };
  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

  const currentParagraphs = paragraphs.slice(
    currentPage * paragraphsPerPage,
    (currentPage + 1) * paragraphsPerPage
  );

  // ----------------------- (1) 왼쪽: 현재 소설 불러오기 -----------------------
  useEffect(() => {
    const fetchNovel = async () => {
      try {
        const accessToken = localStorage.getItem('access_token');
        // novels/current API 호출
        const res = await axios.get(
          'https://i12b206.p.ssafy.io/api/v1/novels/current',
          {
            headers: { Authorization: `Bearer ${accessToken}` }
          }
        );
        const data = res.data.data;
        setTitle(data.title || '제목 없음');

        // paragraphInfoList 시간순 정렬
        const sortedParagraphs = data.paragraphInfoList.sort(
          (a, b) => new Date(a.createAt) - new Date(b.createAt)
        );
        setParagraphs(sortedParagraphs);

        // 참여자 아바타 (최대 4명)
        const hosts = [
          ...new Map(
            sortedParagraphs.map((p) => [p.hostInfo.userId, p.hostInfo])
          ).values()
        ].slice(0, 4);
        setUniqueHosts(hosts);
      } catch (err) {
        console.error('Error fetching novel:', err);
      }
    };
    fetchNovel();
  }, []);

  // ----------------------- (2) 시간에 따른 작성 탭 열림/닫힘 -----------------------
  // 0~5분 -> 작성 탭 열림, 5~10분 -> 작성 탭 닫힘, 반복
  useEffect(() => {
    const checkCanWrite = () => {
      const now = new Date();
      const minute = now.getMinutes() % 10; // 10분 주기로 반복
      setCanWrite(minute < 5); // 0~4분까지 true, 5~9분 false
    };

    checkCanWrite(); // 초기 체크
    const interval = setInterval(checkCanWrite, 1000); // 1초마다 갱신
    return () => clearInterval(interval);
  }, []);

  // activeTab이 "작성"인데, canWrite가 false면 자동으로 "보기" 탭으로 변경
  useEffect(() => {
    if (activeTab === '작성' && !canWrite) {
      setActiveTab('보기');
    }
  }, [canWrite, activeTab]);

  // ----------------------- (3) STOMP WebSocket 연결 -----------------------
  // stompClientRef를 통해 WebSocket 연결 관리
  useEffect(() => {
    // SockJS + Stomp 연결
    const socket = new SockJS('https://i12b206.p.ssafy.io/stomp/chat');
    const stompClient = Stomp.over(socket);

    stompClient.connect(
      {},
      () => {
        console.log('STOMP connected');
        // 구독
        // 실제 서버에서 /sub/chat/room/{paragraphId} 형태일 수도 있고,
        // 상황에 맞춰 경로 조정 필요
        stompClient.subscribe('/sub/chat/room/90', (message) => {
          // 서버가 보내주는 payload를 파싱
          const payload = JSON.parse(message.body);
          if (payload.status === 200) {
            // 실시간 글 내용, 채팅 메시지
            setLiveContent(payload.data.content);
            setChatMessages(payload.data.messages || []);
          }
        });
      },
      (error) => {
        console.error('STOMP error:', error);
      }
    );

    stompClientRef.current = stompClient;

    // cleanup
    return () => {
      if (stompClient && stompClient.connected) {
        stompClient.disconnect(() => {
          console.log('STOMP disconnected');
        });
      }
    };
  }, []);

  // ----------------------- (4) 채팅 전송 -----------------------
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!newChat.trim()) return;

    if (!stompClientRef.current || !stompClientRef.current.connected) {
      console.warn('STOMP client not connected');
      return;
    }

    // 서버로 메시지 전송
    // /pub/chat/message 로 전송 (messageType: 'CHAT')
    const msgPayload = {
      paragraphId: '90',
      message: newChat,
      messageType: 'CHAT'
    };

    stompClientRef.current.send(
      '/pub/chat/message',
      {},
      JSON.stringify(msgPayload)
    );

    setNewChat('');
  };

  // ----------------------- 스타일 -----------------------
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      backgroundColor: isDarkMode ? '#1a1a1a' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      position: 'relative'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      padding: '20px',
      borderBottom: `1px solid ${isDarkMode ? '#333' : '#eee'}`
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      flex: 1
    },
    title: {
      fontSize: '20px',
      fontWeight: 'bold'
    },
    profileImages: {
      display: 'flex',
      alignItems: 'center'
    },
    profileImage: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      border: `2px solid ${isDarkMode ? '#1a1a1a' : '#fff'}`,
      marginLeft: '-10px'
    },
    content: {
      display: 'flex',
      flex: 1,
      margin: '20px',
      gap: '20px',
      position: 'relative'
    },
    panel: {
      flex: 1,
      border: `1px solid ${isDarkMode ? '#333' : '#ccc'}`,
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      backgroundColor: isDarkMode ? '#262626' : '#fff'
    },
    paragraph: {
      flex: 1,
      padding: '15px',
      backgroundColor: isDarkMode ? '#333' : '#f5f5f5',
      borderRadius: '5px',
      fontSize: '16px',
      lineHeight: '1.6'
    },
    navButton: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      padding: '10px 15px',
      fontSize: '20px',
      backgroundColor: '#333',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer'
    },
    rightPanel: {
      width: '50vw',
      border: `1px solid ${isDarkMode ? '#333' : '#ccc'}`,
      padding: '20px',
      borderRadius: '5px',
      backgroundColor: isDarkMode ? '#262626' : '#fff',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    },
    tabContainer: {
      display: 'flex',
      gap: '10px',
      marginBottom: '10px'
    },
    tab: {
      padding: '8px 12px',
      borderRadius: '4px',
      cursor: 'pointer',
      border: `1px solid ${isDarkMode ? '#555' : '#ccc'}`
    },
    activeTab: {
      backgroundColor: isDarkMode ? '#555' : '#ccc',
      fontWeight: 'bold'
    },
    liveContent: {
      minHeight: '80px',
      padding: '10px',
      backgroundColor: isDarkMode ? '#333' : '#f5f5f5',
      borderRadius: '5px'
    },
    chatMessages: {
      flex: 1,
      overflowY: 'auto',
      border: `1px solid ${isDarkMode ? '#555' : '#ccc'}`,
      padding: '10px',
      borderRadius: '5px'
    },
    chatInputContainer: {
      display: 'flex',
      marginTop: '10px'
    },
    chatInput: {
      flex: 1,
      padding: '8px',
      borderRadius: '4px',
      border: `1px solid ${isDarkMode ? '#555' : '#ccc'}`
    },
    chatButton: {
      marginLeft: '5px',
      padding: '8px 12px',
      cursor: 'pointer'
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      borderTop: `1px solid ${isDarkMode ? '#333' : '#eee'}`
    },
    pageInfo: {
      textAlign: 'center',
      flex: 1
    }
  };

  // ----------------------- 렌더링 -----------------------
  return (
    <div style={styles.container}>
      {/* 상단 헤더 */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <ChevronLeft
            style={{ cursor: 'pointer' }}
            onClick={onBack}
            size={24}
          />
          <Book size={24} />
          <span style={styles.title}>{title}</span>
        </div>
        {/* 참여자 아바타 */}
        <div style={styles.profileImages}>
          {uniqueHosts.map((host, index) => (
            <img
              key={host.userId}
              src={host.profileImgUrl || '/api/placeholder/40/40'}
              alt={host.userNickname}
              style={{
                ...styles.profileImage,
                opacity: 1 - index * 0.2,
                zIndex: uniqueHosts.length - index
              }}
            />
          ))}
        </div>
      </header>

      <div style={styles.content}>
        {/* 왼쪽 패널: 페이징된 문단 */}
        <button
          style={{ ...styles.navButton, left: '-50px' }}
          onClick={handlePrevPage}
          disabled={currentPage === 0}
        >
          &lt;&lt;
        </button>
        <div style={styles.panel}>
          {currentParagraphs.slice(0, 2).map((paragraph) => (
            <div key={paragraph.paragraphId} style={styles.paragraph}>
              {paragraph.content}
            </div>
          ))}
        </div>

        <button
          style={{ ...styles.navButton, right: '55vw' }}
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1}
        >
          &gt;&gt;
        </button>

        {/* 오른쪽 패널 */}
        <div style={styles.rightPanel}>
          {/* 탭 */}
          <div style={styles.tabContainer}>
            <div
              style={{
                ...styles.tab,
                ...(activeTab === '보기' ? styles.activeTab : {})
              }}
              onClick={() => setActiveTab('보기')}
            >
              보기
            </div>
            <div
              style={{
                ...styles.tab,
                ...(activeTab === '작성' ? styles.activeTab : {}),
                // 작성 가능 여부(canWrite)에 따라 비활성화 시각 효과
                opacity: canWrite ? 1 : 0.5,
                pointerEvents: canWrite ? 'auto' : 'none'
              }}
              onClick={() => setActiveTab('작성')}
            >
              작성
            </div>
          </div>

          {/* 실시간 내용 */}
          <div style={styles.liveContent}>
            {liveContent || '실시간으로 바뀌는 글 내용이 여기 표시됩니다.'}
          </div>

          {/* 채팅 영역 */}
          <div style={styles.chatMessages}>
            {chatMessages.map((msg, idx) => (
              <div key={idx} style={{ marginBottom: '5px' }}>
                <strong>User {msg.userId}</strong> : {msg.message} <br />
                <small>{msg.createdAt}</small>
              </div>
            ))}
          </div>

          {/* 채팅 입력 */}
          <form style={styles.chatInputContainer} onSubmit={handleChatSubmit}>
            <input
              type="text"
              style={styles.chatInput}
              value={newChat}
              onChange={(e) => setNewChat(e.target.value)}
              placeholder="메시지를 입력하세요"
            />
            <button type="submit" style={styles.chatButton}>
              전송
            </button>
          </form>
        </div>
      </div>

      {/* 하단 푸터 (페이지 정보 + 다크모드) */}
      <footer style={styles.footer}>
        <div style={{ width: '40px' }} /> {/* Spacer */}
        <div style={styles.pageInfo}>
          {currentPage + 1} / {totalPages}
        </div>
        <div style={{ cursor: 'pointer' }} onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </div>
      </footer>
    </div>
  );
};

export default NovelReading;
