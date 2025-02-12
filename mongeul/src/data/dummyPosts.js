// data.js
const dummyPosts = [
  {
    shortEssayId: 7,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 123,
    commentCount: 123,
    hostInfo: {
      userId: 1,
      nickname: "상승규123",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-01T21:44:47.951219",
    lastModifiedAt: "2025-02-04T21:44:47.951219",
    liked: false,
    owner: false, //
  },
  {
    shortEssayId: 6,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 1,
      nickname: "상승규123",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:43:58.631721",
    lastModifiedAt: "2025-02-04T21:43:58.631721",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 5,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 1,
      nickname: "상승규1",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:43:54.75207",
    lastModifiedAt: "2025-02-04T21:43:54.75207",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 4,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 1,
      nickname: "상승규1",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F609%2F2021%2F11%2F19%2F202111190804398010_2_20211119080803313.jpeg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:38:58.153703",
    lastModifiedAt: "2025-02-04T21:38:58.153703",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 3,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 1,
      nickname: "상승규1",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fimgnews.naver.net%2Fimage%2F609%2F2021%2F11%2F19%2F202111190804398010_2_20211119080803313.jpeg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:38:47.814759",
    lastModifiedAt: "2025-02-04T21:38:47.814759",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 2,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNzAzMjVfMjY1%2FMDAxNDkwNDA0ODMyOTk0.9LaEiwlu5Tm_DSSHGUbke1CsWjIShwvdJn08118ZeNMg.sGH3iWi2S9xoZ0-5ySoQG_t7sH-UBUxnNkWfj3FOs64g.JPEG.giocoso95%2FFB_IMG_1490177762424.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 1,
      nickname: "상승규1",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:38:38.739399",
    lastModifiedAt: "2025-02-04T21:38:38.739399",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 1,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNjExMDFfMjQ0%2FMDAxNDc3OTU3MzI5MTMx.M1mFmNF8K3u6b3vVE7cJqFzJEhuf_QS4eg9zlQPTyB8g._pN_F6BJFO0sSp0a0f9gU-sHvxNDu0VsJQ6oIdkYy3Yg.PNG.minew0529%2F20161101_0838491.png&type=ofullfill340_600_png",
    likeCount: 1,
    commentCount: 6,
    hostInfo: {
      userId: 1,
      nickname: "상승규1",
      profileImgUrl: null,
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T21:37:25.834318",
    lastModifiedAt: "2025-02-04T21:37:25.834318",
    liked: false,
    owner: false,
  },
  {
    shortEssayId: 27,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNjExMDFfMjQ0%2FMDAxNDc3OTU3MzI5MTMx.M1mFmNF8K3u6b3vVE7cJqFzJEhuf_QS4eg9zlQPTyB8g._pN_F6BJFO0sSp0a0f9gU-sHvxNDu0VsJQ6oIdkYy3Yg.PNG.minew0529%2F20161101_0838491.png&type=ofullfill340_600_png",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 3,
      nickname: "상승규3",
      profileImgUrl: null,
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T22:30:07.701102",
    lastModifiedAt: "2025-02-04T22:30:07.701102",
    liked: false,
    owner: true,
  },
  {
    shortEssayId: 26,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyMTA3MTFfMjM5%2FMDAxNjI1OTQyMTIzMzkx.kyGF0qHR4qFTBHmF9ibXsLUcbXPlYBx7yOMAgKHeobQg.0i-XqZsyN_GWVR-UqumpT3n-hTpAZWXFkmQRrQ2yXDMg.JPEG.lkace%2F20210711023126.jpg&type=a340",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 3,
      nickname: "상승규3",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T22:30:07.15838",
    lastModifiedAt: "2025-02-04T22:30:07.15838",
    liked: false,
    owner: true,
  },
  {
    shortEssayId: 25,
    content: "나 상승규",
    imgUrl:
      "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAxNjExMDFfMjQ0%2FMDAxNDc3OTU3MzI5MTMx.M1mFmNF8K3u6b3vVE7cJqFzJEhuf_QS4eg9zlQPTyB8g._pN_F6BJFO0sSp0a0f9gU-sHvxNDu0VsJQ6oIdkYy3Yg.PNG.minew0529%2F20161101_0838491.png&type=ofullfill340_600_png",
    likeCount: 0,
    commentCount: 0,
    hostInfo: {
      userId: 3,
      nickname: "상승규3",
      profileImgUrl:
        "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTAxMDhfMjM4%2FMDAxNzM2MzA2ODk4NTI1.B4kWXsJy1DlmR_lCPwFUUbvJa9CFrXT_JRXOm1gcQlwg.3pE98FqTF3s16wic5zUoUPXm5_Na1Yy9JA2seDR3OFUg.JPEG%2Fd.jpg&type=sc960_832",
    },
    keywords: ["고양이", "사자"],
    createdAt: "2025-02-04T22:30:06.570782",
    lastModifiedAt: "2025-02-04T22:30:06.570782",
    liked: false,
    owner: true,
  },
];

export default dummyPosts;
