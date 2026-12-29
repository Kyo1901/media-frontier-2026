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
app.get("/api/articles", (req,res) => {
    // 섹션별 기사 목록을 전달
    //  - 섹션이 없으면 기사 전체 목록을 전달

    const section = req.query.section;
    
    // if(section) return res.json( articles.filter(a => a.section === section) );
    // res.json(articles);

    const list = section ? articles.filter(a => a.section === section) : articles;
    res.json(list);
});

// 기사 ID 를 지정하여 특정 기사를 응답
app.get("/api/articles/:id", (req, res) => {
    // 기사 목록에 요청한 ID 가 있는지 탐색(find)
    const one = articles.find(a => a.id === Number(req.params.id));

    // 기사 목록에 없는 ID 인 경우 404 코드를 응답으로 보낸다.
    //  → 클라이언트에서도 기사가 없는 경우를 처리할 수 있도록 404 코드를 전달
    if(!one) return res.status(404).json({error: "없는 기사"});

    res.json(one);
})



// 포트 3000번으로 서버 켜기
app.listen(3000, error => {
    if (error) throw error;
    // Error: listen EADDRINUSE: address already in use :::3000
    console.log("[서버] http://localhost:3000");
});