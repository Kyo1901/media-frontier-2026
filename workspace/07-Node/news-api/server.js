// server.js

// HTTP 서버를 간결하게 만들기 위해 Express 패키지를 사용
import express from "express";

// express 로 서버를 생성
const app = express();    // 새 서버 프로그램(application)을 생성

// 요청별 처리
app.get("/", (req, res) => res.send("안녕하세요!"));

// 포트 3000번으로 서버 켜기
app.listen(3000, error => {
    if (error) throw error;
    // Error: listen EADDRINUSE: address already in use :::3000
    console.log("[서버] http://localhost:3000");
});