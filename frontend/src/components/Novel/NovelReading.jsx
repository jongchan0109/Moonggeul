import React, { useState, useEffect } from 'react';
import { ChevronLeft, Book, Moon, Sun } from 'lucide-react';
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";

const NovelReading = () => {
    const navigate = useNavigate();
  const { novelId } = useParams();
  const [paragraphs, setParagraphs] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [uniqueHosts, setUniqueHosts] = useState([]);
  const [title, setTitle] = useState('');
  const [selectedParagraph, setSelectedParagraph] = useState(null);
  const [selectedParagraphSide, setSelectedParagraphSide] = useState(null); // 왼쪽/오른쪽 문단 클릭 여부
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [currentUser, setCurrentUser] = useState(null); // 현재 로그인한 사용자 정보

  // "작가 정보" (문단의 hostInfo.userId 로부터 가져올 정보)
  const [authorInfo, setAuthorInfo] = useState(null);

  // 댓글 작성자들(userId -> userInfo) 정보를 캐싱할 객체
  const [userInfoMap, setUserInfoMap] = useState({});

  const paragraphsPerPage = 4;
    const handleBack = () => {
        navigate(-1); //뒤로가기
      };
  // ------------------------------------------------------------------
  // 1) 소설 본문(Paragraph) 가져오기
  // ------------------------------------------------------------------
  useEffect(() => {
    const fetchNovel = async () => {
      try {
        const accessToken = localStorage.getItem('access_token');
        const response = await axios.get(
          `https://i12b206.p.ssafy.io/api/v1/novels/${novelId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`
            }
          }
        );
        setTitle(response.data.data.title);

        // paragraph 정렬
        const sortedParagraphs = response.data.data.paragraphInfoList.sort(
          (a, b) => new Date(a.createAt) - new Date(b.createAt)
        );
        setParagraphs(sortedParagraphs);

        // unique host (최대 4명)
        const hosts = [
          ...new Map(
            sortedParagraphs.map(p => [p.hostInfo.userId, p.hostInfo])
          ).values()
        ].slice(0, 4);
        setUniqueHosts(hosts);
      } catch (error) {
        console.error('Error fetching novel:', error);
      }
    };

    fetchNovel();
  }, [novelId]);

  // ------------------------------------------------------------------
  // 2) 현재 로그인한 사용자 정보 가져오기
  // ------------------------------------------------------------------
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const accessToken = localStorage.getItem('access_token');
        const response = await axios.get(
          'https://i12b206.p.ssafy.io/api/v1/users/my',
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        setCurrentUser(response.data.data);
      } catch (error) {
        console.error('Error fetching current user:', error);
      }
    };
    fetchCurrentUser();
  }, []);

  // ------------------------------------------------------------------
  // 3) userId로 사용자 정보를 가져오고, userInfoMap에 캐싱
  // ------------------------------------------------------------------
  const fetchUser = async (userId) => {
    // 이미 userInfoMap에 있으면 API 호출 X
    if (userInfoMap[userId]) {
      return userInfoMap[userId];
    }
    try {
      const accessToken = localStorage.getItem('access_token');
      const response = await axios.get(
        `https://i12b206.p.ssafy.io/api/v1/users/${userId}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      const userData = response.data.data;
      setUserInfoMap(prev => ({ ...prev, [userId]: userData }));
      return userData;
    } catch (error) {
      console.error('Error fetching user info:', error);
      return null;
    }
  };

  // ------------------------------------------------------------------
  // 4) 페이지네이션
  // ------------------------------------------------------------------
  const totalPages = Math.ceil(paragraphs.length / paragraphsPerPage);
  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  };
  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages - 1, prev + 1));
  };
  const currentParagraphs = paragraphs.slice(
    currentPage * paragraphsPerPage,
    (currentPage + 1) * paragraphsPerPage
  );

  // ------------------------------------------------------------------
  // 5) 문단 클릭 시 해당 문단 정보와 댓글 불러오기
  // ------------------------------------------------------------------
  const handleParagraphClick = (paragraph, side) => {
    // 이미 선택된 문단이면 닫기
    if (selectedParagraph?.paragraphId === paragraph.paragraphId) {
      setSelectedParagraph(null);
      setSelectedParagraphSide(null);
      setComments([]);
      setAuthorInfo(null);
    } else {
      // 새로 열기
      setSelectedParagraph(paragraph);
      setSelectedParagraphSide(side);
    }
  };

  // 문단 선택(selectedParagraph)이 바뀔 때마다: 작가 정보, 댓글 불러오기
  useEffect(() => {
    const fetchData = async () => {
      if (!selectedParagraph) return;

      // 1) 작가 정보 가져오기
      const author = await fetchUser(selectedParagraph.hostInfo.userId);
      setAuthorInfo(author);

      // 2) 댓글 가져오기
      try {
        const accessToken = localStorage.getItem('access_token');
        const response = await axios.get(
          `https://i12b206.p.ssafy.io/api/v1/paragraphs/comments/${selectedParagraph.paragraphId}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        const fetchedComments = response.data.data.messages || [];
        setComments(fetchedComments);

        // 3) 댓글 작성자들의 userInfo도 캐싱
        const uniqueUserIds = [...new Set(fetchedComments.map(c => c.userId))];
        await Promise.all(uniqueUserIds.map(id => fetchUser(id)));
      } catch (error) {
        console.error('Error fetching comments:', error);
      }
    };

    fetchData();
  }, [selectedParagraph]);

  // ------------------------------------------------------------------
  // 6) 댓글 작성
  // ------------------------------------------------------------------
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !selectedParagraph) return;

    try {
      const accessToken = localStorage.getItem('access_token');
      await axios.post(
        `https://i12b206.p.ssafy.io/api/v1/paragraphs/comments/${selectedParagraph.paragraphId}`,
        { content: newComment }, // content로 전송
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // 댓글 다시 불러오기
      const response = await axios.get(
        `https://i12b206.p.ssafy.io/api/v1/paragraphs/comments/${selectedParagraph.paragraphId}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setComments(response.data.data.messages);
      // 작성자 정보 캐싱(필요하면 추가로 불러올 수 있음)
      setNewComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  // ------------------------------------------------------------------
  // 7) 댓글 삭제
  // ------------------------------------------------------------------
  const handleDeleteComment = async (commentId) => {
    try {
      const accessToken = localStorage.getItem('access_token');
      await axios.delete(
        `https://i12b206.p.ssafy.io/api/v1/paragraphs/comments/${commentId}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // 삭제 후 댓글 다시 불러오기
      const response = await axios.get(
        `https://i12b206.p.ssafy.io/api/v1/paragraphs/comments/${selectedParagraph.paragraphId}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setComments(response.data.data.messages);
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  // ------------------------------------------------------------------
  // 8) 스타일 정의
  // ------------------------------------------------------------------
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
      lineHeight: '1.6',
      cursor: 'pointer'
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
    },

    // 댓글 패널 스타일 (오른쪽/왼쪽에 절대 배치, 너비 50vw)
    commentPanel: {
      position: 'absolute',
      top: '20px',
      bottom: '20px',
      width: '40vw',
      border: `1px solid ${isDarkMode ? '#333' : '#ccc'}`,
      backgroundColor: isDarkMode ? '#1a1a1a' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      padding: '10px',
      overflowY: 'auto',
      zIndex: 10,
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      borderRadius: '8px'
    },
    chatTitle: {
      fontSize: '1.2rem',
      marginBottom: '10px',
      fontWeight: 'bold'
    },
    chatBubbleContainer: {
      margin: '5px 0',
      display: 'flex',
      alignItems: 'flex-end'
    },
    chatBubble: {
      maxWidth: '70%',
      padding: '10px',
      borderRadius: '10px',
      margin: '5px',
      lineHeight: '1.4'
    },
    deleteButton: {
      background: 'none',
      border: 'none',
      color: '#ff4d4f',
      cursor: 'pointer',
      fontSize: '0.8rem',
      marginLeft: '10px'
    },
    avatarWrapper: {
      position: 'relative'
    },
    avatar: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    greenDot: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: 'green',
      border: '2px solid white'
    }
  };

  // ------------------------------------------------------------------
  // 9) 렌더링
  // ------------------------------------------------------------------
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <ChevronLeft
            style={{ cursor: 'pointer' }}
            onClick={handleBack}
            size={24}
          />
          <Book size={24} />
          <span style={styles.title}>{title}</span>
        </div>
        <div style={styles.profileImages}>
          {uniqueHosts.map((host, index) => (
            <img
              key={host.userId}
              src={host.profileImgUrl || '/api/placeholder/40/40'}
              alt={host.userNickname}
              style={{
                ...styles.profileImage,
                opacity: 1 - (index * 0.2),
                zIndex: uniqueHosts.length - index
              }}
            />
          ))}
        </div>
      </header>

      <div style={styles.content}>
        <button
          style={{ ...styles.navButton, left: '-50px' }}
          onClick={handlePrevPage}
          disabled={currentPage === 0}
        >
          &lt;&lt;
        </button>

        {/* 왼쪽 패널 */}
        <div style={styles.panel}>
          {currentParagraphs.slice(0, 2).map((paragraph) => (
            <div
              key={paragraph.paragraphId}
              style={styles.paragraph}
              onClick={() => handleParagraphClick(paragraph, 'left')}
            >
              {paragraph.content}
            </div>
          ))}
        </div>

        {/* 오른쪽 패널 */}
        <div style={styles.panel}>
          {currentParagraphs.slice(2, 4).map((paragraph) => (
            <div
              key={paragraph.paragraphId}
              style={styles.paragraph}
              onClick={() => handleParagraphClick(paragraph, 'right')}
            >
              {paragraph.content}
            </div>
          ))}
        </div>

        <button
          style={{ ...styles.navButton, right: '-50px' }}
          onClick={handleNextPage}
          disabled={currentPage === totalPages - 1}
        >
          &gt;&gt;
        </button>

        {/* 댓글 패널 */}
        {selectedParagraph && (
          <div
            style={{
              ...styles.commentPanel,
              [selectedParagraphSide === 'left' ? 'right' : 'left']: '20px'
            }}
          >
            {/* 채팅창 상단 제목: "작가닉네임의 채팅창" */}
            <div style={styles.chatTitle}>
              {authorInfo?.nickname
                ? `${authorInfo.nickname}의 채팅창`
                : '채팅창'}
            </div>

            {/* 댓글 목록 */}
            {comments.map((comment) => {
              const isHost = comment.userId === selectedParagraph.hostInfo.userId; // 문단 작성자
              const userData = userInfoMap[comment.userId];
              return (
                <div
                  key={comment.commentId}
                  style={{
                    ...styles.chatBubbleContainer,
                    justifyContent: isHost ? 'flex-end' : 'flex-start'
                  }}
                >
                  {/* 왼쪽 정렬(타인)일 때 아바타가 앞에, 오른쪽 정렬(호스트)일 때 뒤에 배치 */}
                  {(!isHost) && (
                    <div style={{ ...styles.avatarWrapper, marginRight: '8px' }}>
                      <img
                        src={userData?.profileImgUrl || '/api/placeholder/40/40'}
                        alt="avatar"
                        style={styles.avatar}
                      />
                      {comment.userId === currentUser?.userId && (
                        <div style={styles.greenDot}></div>
                      )}
                    </div>
                  )}

                  {/* 채팅 말풍선 */}
                  <div
                    style={{
                      ...styles.chatBubble,
                      backgroundColor: isHost ? '#3498db' : '#ccc',
                      color: isHost ? '#fff' : '#000'
                    }}
                  >
                    {comment.content}
                    {/* 본인 댓글이면 x버튼 노출 */}
{/*                     {comment.userId === currentUser?.userId && ( */}
{/*                       <button */}
{/*                         onClick={() => handleDeleteComment(comment.commentId)} */}
{/*                         style={styles.deleteButton} */}
{/*                       > */}
{/*                         x */}
{/*                       </button> */}
{/*                     )} */}
                  </div>

                  {/* 오른쪽 정렬(호스트)일 때 아바타가 뒤에 배치 */}
                  {isHost && (
                    <div style={{ ...styles.avatarWrapper, marginLeft: '8px' }}>
                      <img
                        src={userData?.profileImgUrl || '/api/placeholder/40/40'}
                        alt="avatar"
                        style={styles.avatar}
                      />
                      {comment.userId === currentUser?.userId && (
                        <div style={styles.greenDot}></div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* 댓글 작성 폼 */}
            <form onSubmit={handleCommentSubmit} style={{ marginTop: '10px' }}>
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                style={{
                  width: '80%',
                  padding: '5px',
                  borderRadius: '4px',
                  border: `1px solid ${isDarkMode ? '#555' : '#ccc'}`
                }}
                placeholder="댓글을 입력하세요."
              />
              <button
                type="submit"
                style={{
                  marginLeft: '5px',
                  padding: '5px 10px',
                  cursor: 'pointer'
                }}
              >
                등록
              </button>
            </form>
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        <div style={{ width: '40px' }} /> {/* Spacer */}
        <div style={styles.pageInfo}>
          {currentPage + 1} / {totalPages}
        </div>
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
        </div>
      </footer>
    </div>
  );
};

export default NovelReading;
