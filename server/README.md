# 커피 주문 앱 백엔드 서버

Express.js를 사용한 커피 주문 앱의 백엔드 API 서버입니다.

## 🚀 시작하기

### 설치
```bash
npm install
```

### 개발 서버 실행
```bash
npm run dev
```

### 프로덕션 서버 실행
```bash
npm start
```

## 📡 API 엔드포인트

### 기본
- `GET /` - 서버 상태 확인
- `GET /api/health` - 헬스 체크

### 메뉴
- `GET /api/menus` - 모든 메뉴 목록 조회
- `GET /api/options` - 모든 옵션 목록 조회

### 주문
- `POST /api/orders` - 새 주문 생성
- `GET /api/orders` - 모든 주문 목록 조회
- `PUT /api/orders/:id/status` - 주문 상태 변경

### 관리자
- `GET /api/admin/dashboard` - 관리자 대시보드 데이터 조회

## 🔧 기술 스택

- **Node.js** - JavaScript 런타임
- **Express.js** - 웹 프레임워크
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - 환경 변수 관리
- **nodemon** - 개발 서버 자동 재시작

## 📁 프로젝트 구조

```
server/
├── index.js          # 메인 서버 파일
├── config.js         # 서버 설정
├── package.json      # 프로젝트 의존성
└── README.md         # 프로젝트 문서
```

## 🌐 서버 정보

- **포트**: 3001
- **개발 서버**: http://localhost:3001
- **API 베이스 URL**: http://localhost:3001/api
