// server.js

// HTTP 서버를 간결하게 만들기 위해 Express 패키지를 사용
import express from "express";
import { readFile } from "node:fs/promises";

// articles.json 의 기사 목록을 읽어오기
const articles = JSON.parse(await readFile("articles.json", "utf-8"));

// express 로 서버를 생성
const app = express();    // 새 서버 프로그램(application)을 생성

// 요청별 처리

// 메인 페이지
app.get("/", (req, res) => res.send("뉴스 API"));

// 기사 목록(JSON 형식)
//  res.json = JSON.stringfy 와 "Content-Type: application/json" 을 동시에 처리
app.get("/api/articles", (req,res) => res.json(articles));



// 포트 3000번으로 서버 켜기
app.listen(3000, error => {
    if (error) throw error;
    // Error: listen EADDRINUSE: address already in use :::3000
    console.log("[서버] http://localhost:3000");
});