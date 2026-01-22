# 1. 베이스 이미지 설정 (Node.js LTS 버전)
FROM node:20-alpine

# 2. 작업 디렉토리 생성
WORKDIR /app

# 3. 의존성 파일 복사 및 설치
# package.json과 package-lock.json을 먼저 복사하여 캐시 활용
COPY package*.json ./
RUN npm install --production

# 4. 소스 코드 복사
COPY . .

# 5. 서버 포트 노출
EXPOSE 3000

# 6. 애플리케이션 실행
CMD ["npm", "start"]
