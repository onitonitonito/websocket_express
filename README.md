# 🔮 WebSocket Express 채팅 앱

Express.js와 WebSocket(ws 라이브러리)을 활용하여 구축한 실시간 에코 채팅 애플리케이션입니다. 클라이언트와 서버 간의 양방향 통신을 통해 실시간 메시지 송수신 기능을 제공합니다.



## ✨ 주요 기능

- **실시간 메시징**: WebSocket을 통한 지연 없는 실시간 데이터 전송
- **에코 서버 기능**: 서버가 수신한 메시지를 즉시 클라이언트에게 반환하여 연결 상태 확인
- **상태 모니터링**: 서버 연결 상태(연결됨, 연결 끊김) 실시간 표시
- **현대적인 UI/UX**: 
  - 다크 모드 기반의 프리미엄 디자인
  - 부드러운 애니메이션 및 호버 효과
  - 발신자별(나/서버/시스템) 차별화된 메시지 레이아웃 및 이모지 적용
  - 자동 스크롤 기능으로 최신 메시지 우선 확인



## 🛠 기술 스택

- **Backend**: Node.js, Express.js (v5.2.1)
- **WebSocket**: ws (v8.19.0)
- **Frontend**: HTML5, Vanilla CSS3, JavaScript (ES6+)



## 📦 설치 및 실행 방법

### 1. 전제 조건
- Node.js (v14 이상 권장)
- npm (Node.js 설치 시 함께 설치됨)

### 2. 프로젝트 설치
```bash
git clone [저장소 URL]
cd websocket-express
npm install
```

### 3. 서버 실행
```bash
# 기본 실행
node server.js

# 개발 모드 (필요 시 nodemon 등 사용 가능)
npm run dev (스크립트 등록 시)
```

### 4. 접속
브라우저에서 다음 주소로 접속합니다:
`http://localhost:3000`



## 🐳 Docker를 이용한 배포

이 프로젝트는 Docker를 사용하여 간편하게 배포할 수 있습니다.



### Docker 빌드 및 실행 (Docker CLI)

```bash
# 이미지 빌드
docker build -t websocket-chat .

# 컨테이너 실행
docker run -d -p 3000:3000 --name chat-app websocket-chat
```



### Docker Compose를 이용한 실행 (권장)

```bash
# 서비스 실행 (백그라운드)
docker-compose up -d

# 로그 확인
docker-compose logs -f

# 서비스 중지
docker-compose down
```




## 📂 프로젝트 구조

```text
websocket-express/
├── public/              # 정적 웹 자원
│   ├── index.html       # 메인 채팅 UI 및 클라이언트 로직
│   └── styles/          
│       └── style.css    # UI 스타일링 (다크 모드, 애니메이션)
├── server.js            # Node.js Express 서버 및 WebSocket 핸들러
├── package.json         # 프로젝트 설정 및 의존성 관리
└── README.md            # 프로젝트 문서
```



## 🔧 주요 설정 (server.js)

서버 포트는 환경 변수 `PORT`를 통해 변경할 수 있으며, 기본값은 `3000`입니다.

```javascript
const PORT = process.env.PORT || 3000;
```



## 📝 라이선스

이 프로젝트는 ISC 라이선스를 따릅니다.



## 🤝 기여 방법

1. 프로젝트를 Fork합니다.
2. 새로운 Feature 브랜치를 만듭니다 (`git checkout -b feature/AmazingFeature`).
3. 변경 사항을 Commit합니다 (`git commit -m 'Add some AmazingFeature'`).
4. 브랜치에 Push합니다 (`git push origin feature/AmazingFeature`).
5. Pull Request를 생성합니다.