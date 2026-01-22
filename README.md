## 🚀 기능

- 실시간 메시지 전송 및 수신
- 다중 클라이언트 지원
- 접속/해제 알림
- 반응형 웹 디자인



## 📦 의존성

- Node.js (v14 이상)
- npm (v6 이상)
- Express.js (v5.2.1)
- ws (v8.19.0)



## 🛠 설치 방법

1. 저장소 클론

   ```bash
   git clone [저장소 URL]
   cd websocket
   ```
   
2. 의존성 설치

   ```bash
npm install
   ```

3. 서버 실행

   ```bash
node server.js
   ```

4. 브라우저에서 접속

   ```
   http://localhost:3000
   ```

## 📂 프로젝트 구조





```
websocket/
├── public/              # 정적 파일
│   ├── index.html       # 메인 페이지
│   ├── script.js        # 클라이언트 사이드 스크립트
│   └── styles/          
│       └── style.css    # 스타일시트
├── server.js            # 서버 코드
├── package.json         # 의존성 관리
└── README.md            # 이 파일
```

## 🔧 환경 변수

`.env` 파일을 생성하여 다음 변수들을 설정할 수 있습니다:





```
PORT=3000                # 서버 포트 (기본값: 3000)
```

## 🧪 테스트

```bash
# 서버 실행
node server.js

# 다른 터미널에서 클라이언트 테스트
curl http://localhost:3000
```



## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.



## 🙋‍♂️ 문의

문제가 있거나 개선 사항이 있다면 이슈를 등록해주세요.



## 🤝 기여

기여는 항상 환영합니다! PR을 보내주시면 검토하겠습니다.