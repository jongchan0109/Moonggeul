# Mongeul: 함께 만드는 글, 함께 읽는 글

## ✨ 프로젝트 개요
**Mongeul**는 실시간 릴레이 소설, 투표 기반 스토리 발전, 일일 백일장 등 다양한 글쓰기와 독서 활동을 즐길 수 있는 플랫폼입니다. 사용자는 AI의 도움을 받아 글을 작성하고, 다른 사람들과 함께 이야기를 만들어나갈 수 있습니다.

## 🎯 주요 기능

### 1️⃣ 릴레이 소설 공간
- **실시간 참여**: 선착순으로 사용자들이 이어 쓴 소설을 실시간으로 창작하고 공유.

### 2️⃣ 투표 기반 릴레이 소설
- **카테고리 및 투표 시스템**: 작성된 글 중 가장 많은 투표를 받은 글이 다음날의 스토리로 이어짐.

### 3️⃣ 일일 백일장
- **숏폼 기반 글쓰기**: 매일 제공되는 새로운 주제를 활용해 짧은 글 작성 및 공유.

### 4️⃣ 개인 원고지
- **롱폼 글 작성**: AI의 도움을 받아 자유롭게 글을 작성할 수 있는 공간 제공.

### 5️⃣ 독서 토의 및 토론 공간
- **AI 요약 서비스**: 스캔한 텍스트를 기반으로 토론하고 주요 내용을 요약.

---

## 🏗️ 프로젝트 구조

```plaintext
📂 Mongeul
├── 📁 frontend/               # 프론트엔드: React 기반 UI 코드
│   ├── 📁 public/             # 정적 파일
│   ├── 📁 src/                # React 컴포넌트와 페이지
│   │   ├ 📁 components/.      # 재사용 가능한 UI 컴포넌트
│   │   ├ 📁 assets/           # 이미지, 폰트, 동영상 등 정적 리소스
│   │   ├ 📁 hooks/            # 커스텀 훅 및 React 훅
│   │   ├ 📁 pages/            # 개별 페이지 단위 컴포넌트
│   │   ├ 📁 constants/        # 전역 상수
│   │   ├ 📁 styles/           # 전역 또는 페이지별 스타일 파일(css)
│   │   ├ 📁 utils/            # 유틸리티
│   │   ├ App.js
│   │   └ index.js
│   ├── .gitignore
│.  ├── README.md              # 프로젝트 설명 및 실행 가이드
│   └── package.json           # 프론트엔드 의존성 및 스크립트.  
│
├── 📁 backend/                # 백엔드: Spring Boot 기반 API 서버
│   ├── 📁 src/                # 백엔드 소스 코드
│   ├── 📁 resources/          # 설정 파일 (application.yml 등)
│   └── build.gradle           # 백엔드 빌드 설정
│
├── 📁 database/               # 데이터베이스 관련 파일
│   ├── init.sql               # 초기 스키마 및 데이터
│   └── README.md              # DB 구조 설명
│
├── 📁 infra/                  # 인프라 설정 파일
│   ├── Dockerfile             # Docker 이미지 빌드 파일
│   ├── docker-compose.yml     # 로컬 환경 구성 파일
│   └── deploy/                # AWS EC2 배포 스크립트
│
└── README.md                  # 프로젝트 설명
```

---

## 🚀 시작하기


### 1️⃣ **백엔드 실행**
1. `backend` 디렉토리로 이동:
   ```bash
   cd backend
   ```
2. 의존성 설치 및 서버 실행:
   ```bash
   ./gradlew bootRun
   ```

### 2️⃣ **프론트엔드 실행**
1. `frontend` 디렉토리로 이동:
   ```bash
   cd ../frontend
   ```
2. 의존성 설치:
   ```bash
   npm install
   ```
3. 개발 서버 실행:
   ```bash
   npm start
   ```

### 3️⃣ **브라우저에서 확인**
- 프론트엔드 실행 후 브라우저에서 아래 주소를 열어 확인:
  👉 **http://localhost:3000**

---

## 🛠️ 로컬 실행 환경

### 필수 사항
- **Node.js**: 18 이상
- **Java**: 21 이상

### 권장 브라우저
- Google Chrome 최신 버전
- Microsoft Edge 최신 버전

---

## 📌 기술 스택

### **Frontend**
- React, JavaScript, HTML5, Tailwind CSS

### **Backend**
- Java 21, Spring Boot 3.3.7, Spring Data JPA
- Grafana, Prometheus

### **Database**
- MySQL, Redis

### **Infra**
- Ubuntu 24.04, Docker, AWS EC2

---

## 📆 개발 일정 및 목업
- **목업**: https://www.figma.com/design/jdETmgyjGSXUpMzxKxLRhU/자율?node-id=3-2&t=AysjwK27P0sfxejJ-1
- **기능 명세서**: https://burly-pirate-cc2.notion.site/2e00e217a012429baab265d05a50175f
---

## 🧑‍💻 팀 구성
- **PM & Tech Lead**: 김다현
- **Frontend**: 정다인, 박상호
- **Backend**: 김찬우, 김종찬
- **Infra**: 김재혁


