/**
 * @file server.js
 * @description Express와 WebSocket(ws)을 사용한 간단한 에코 서버입니다.
 * 클라이언트로부터 받은 메시지를 다시 클라이언트에게 돌려주는 기능을 수행합니다.
 */

const express = require('express');
const WebSocket = require('ws');
const http = require('http');

const app = express();
const server = http.createServer(app);

// HTTP 서버를 기반으로 WebSocket 서버를 생성합니다.
const wss = new WebSocket.Server({ server });

// 'public' 디렉토리의 정적 파일(HTML, CSS, JS 등)을 제공합니다.
app.use(express.static('public'));

/**
 * WebSocket 연결 이벤트 핸들러
 * 클라이언트가 서버에 접속했을 때 호출됩니다.
 */
wss.on('connection', (ws) => {
    console.log('새로운 클라이언트가 연결되었습니다.');
    
    // 연결 성공 시 클라이언트에게 초기 메시지를 전송합니다.
    ws.send(JSON.stringify({
        type: 'connection',
        message: 'WebSocket 서버에 연결되었습니다.',
        timestamp: new Date().toISOString()
    }));

    // 클라이언트로부터 메시지를 받았을 때의 처리
    ws.on('message', (message) => {
        console.log('수신된 메시지:', message.toString());
        
        // 받은 메시지를 그대로 클라이언트에게 다시 보냅니다 (에코 기능).
        ws.send(JSON.stringify({
            type: 'server',
            message: message.toString(),
            timestamp: new Date().toISOString()
        }));
    });

    // 클라이언트 연결이 끊겼을 때의 처리
    ws.on('close', () => {
        console.log('클라이언트 연결이 종료되었습니다.');
    });
});

// 서버를 실행할 포트를 설정합니다 (기본값 3000).
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`서버가 다음 주소에서 실행 중입니다: http://localhost:${PORT}`);
});

