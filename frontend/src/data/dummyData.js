// src/data/dummyData.js

const dummyResponse = {
  status: 200,
  data: {
    content: Array.from({ length: 150 }, (_, index) => ({
      essayId: 100 - index, // ID 20부터 1까지 역순으로 생성
      title: `인생을 바꾸는 작은 습관들, 끌어당김의 인생글 ${20 - index}`,
      content:
        "대통령의 국법상 행위는 문서로써 하며, 이 문서에는 국무총리와 관계 국무위원이 부서한다. 군사에 관한 것도 또한 같다. ..이렇게 생각을 .. ",
      imageUrl: "https://test-url",
      createDate: `2025-02-${String(20 - index).padStart(
        2,
        "0"
      )}T14:25:48.20148`,
      lastModifyDate: `2025-02-${String(20 - index).padStart(
        2,
        "0"
      )}T14:25:48.20148`,
      hostInfo: {
        userId: 2,
        nickname: `user${20 - index}`,
        profilePath: null,
      },
      isOwner: false,
      isLiked: false,
      likeCount: Math.floor(Math.random() * 10), // 0~9 랜덤 좋아요 개수
      commentCount: Math.floor(Math.random() * 5), // 0~4 랜덤 댓글 개수
      keywords: [
        "React",
        "JavaScript",
        "CSS",
        "Node.js",
        "Express",
        "API",
        "Backend",
        "Server",
        "Database",
      ].slice(0, Math.floor(Math.random() * 3) + 1), // 1~3개 랜덤 키워드 선택
    })),
    pageable: {
      pageNumber: 0,
      pageSize: 20,
      sort: [
        {
          direction: "DESC",
          property: "createdDate",
          ignoreCase: false,
          nullHandling: "NATIVE",
          ascending: false,
          descending: true,
        },
      ],
      offset: 0,
      paged: true,
      unpaged: false,
    },
    size: 20,
    number: 0,
    sort: [
      {
        direction: "DESC",
        property: "createdDate",
        ignoreCase: false,
        nullHandling: "NATIVE",
        ascending: false,
        descending: true,
      },
    ],
    first: true,
    last: false,
    numberOfElements: 20,
    empty: false,
  },
  success: true,
  timeStamp: "2025-02-03T14:48:13.994643",
};

export default dummyResponse;
