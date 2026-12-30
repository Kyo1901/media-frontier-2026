// server.js

// HTTP 서버를 간결하게 만들기 위해 Express 패키지를 사용
import express from "express";
import { readFile } from "node:fs/promises";

// articles.json 의 기사 목록을 읽어오기
const articles = JSON.parse(await readFile("articles.json", "utf-8"));

// express 로 서버를 생성
const app = express();    // 새 서버 프로그램(application)을 생성

// 로그 미들웨어
//  - 클라이언트가 요청한 정보를 로그로 출력하는 중간 소프트웨어
//  - 요청을 처리하기 전에 미들웨어에서 먼저 요청의 정보를 받고
//    정보를 로그로 출력
//  → 요청보다 선처리가 되어야하기 때문에 요청보다 위에 작성을 해야한다.
app.use((req, res, next) => {
    // 시간 데이터를 반환
    const time = new Date().toLocaleTimeString();
    //  new Date()              : 현재 시각 데이터를 생성
    //  toLocaleTimeString()    : 현재 PC 기준의 지역 시간대로 문자열 형식의 시간을 표현

    console.log("[로그]", time, req.method, req.url);

    // 다음 단계로 넘어가기 위해서는 next() 를 호출해야한다.
    next();
});

// 요청 횟수 미들웨어
let requestCount = 0;
app.use((req, res, next) => {
    // 요청 횟수를 1 증가
    requestCount++;

    // 다음 단계 넘어가기
    next();
});

// 로그 저장 미들웨어
//  - 최근 요청을 로그에 배열로 저장
const logs = [];
app.use((req, res, next) => {
    // 요청의 메서드와 URL 주소를 배열에 저장
    logs.push({method: req.method, url: req.url});
    next();
});


// 클라이언트가 보낸 요청의 본문을 읽어 req.body 에 저장
app.use(express.json());

// 정적 파일 전달
//  - public 폴더 내의 HTML, CSS, JS, 이미지 등의 파일을 전달
app.use(express.static("public"));



// 요청별 처리
// 메인 페이지
// app.get("/", (req, res) => res.send("뉴스 API"));
// → 메인페이지는 public/index.html 이 담당하기 때문에
//   해당 라우트는 제거

// 기사 목록(JSON 형식)
//  - res.json = JSON.stringfy 와 "Content-Type: application/json" 을 동시에 처리
app.get("/api/articles", (req,res) => {
    // 섹션별 기사 목록을 전달
    //  - 섹션이 없으면 기사 전체 목록을 전달
    //  - /api/articles                         → 기사 전체 목록
    //  - /api/articles?section=정치            → 정치 기사 목록
    //  - /api/articles?section=정치&limit=3    → 정치 기사 목록(3개)
    const section = req.query.section;

    // 요청한 limit 이 없는 경우에는 기사 전체
    const limit = Number(req.query.limit) || articles.length;
    
    const list = section ? articles.filter(a => a.section === section) : articles;

    res.json(list.slice(0, limit));
});

// 기사 ID 를 지정하여 특정 기사를 응답
app.get("/api/articles/:id", (req, res) => {
    // 기사 목록에 요청한 ID 가 있는지 탐색(find)
    const one = articles.find(a => a.id === Number(req.params.id));

    // 기사 목록에 없는 ID 인 경우 404 코드를 응답으로 보낸다.
    //  → 클라이언트에서도 기사가 없는 경우를 처리할 수 있도록 404 코드를 전달
    if(!one) return res.status(404).json({error: "없는 기사"});

    res.json(one);
});

// 기자별 기사 수를 전달
app.get("/api/reporters", (req, res) => {
    // 기자별 기사 수를 저장할 객체
    //  = {"조채원": 43, "김예은": 43, "이지민": 39, ...}
    const counts = {};
    for (const a of articles)
        counts[a.reporter] = (counts[a.reporter] || 0) + 1;

    //  = {"조채원": 43, "김예은": 43, "이지민": 39, ...}
    //  → [ ["조채원",43], ["김예은", 43], ["이지민", 39], ... ] 
    const list = Object.entries(counts) // 객체 → 배열
        .map(([reporter, count]) => ({ reporter, count }))
        .sort((x, y) => y.count - x.count);
    //  = [
    //      {reporter:"조채원", count:43},
    //      {reporter:"김예은", count:43},
    //      {reporter:"이지민", count:39},
    //      ...
    //    ]
    res.json(list);
});

app.get("/api/popular", (req, res) => {
    // 제한 수
    //  - 쿼리에 limit 이 있으면 쿼리에 전달된 값을 저장.
    //    없으면 5 를 저장
    const limit = Number(req.query.limit) || 5;

    const ordered = articles
        .filter(a => a.views !== null)
        .sort((x, y) => y.views - x.views);
    
    res.json(ordered.slice(0, limit));
});

// ----------------------------------------------------------------------
// 현재 기사에서 다음 기사 정보를 요청의 응답을 보내기
app.get("/api/articles/:id/next", (req, res) => {
    // 현재 기사(id)의 다음 기사의 ID 
    //  → 경로의 정보가 있는 params 에는 문자열로만 저장되기 때문에
    //    숫타 타입을 다루기 위해서는 Number() 함수를 사용해야한다.
    const nextId = Number(req.params.id) + 1;

    // 다음 기사의 ID 를 기준으로 기사를 탐색(find)
    const next = articles.find(a => a.id === nextId);

    // 다음 기사의 존재 여부를 검사
    if(!next) return res.status(404).json({error: "다음 기사 없음"});

    // 다음 기사의 정보를 JSON 으로 응답하기
    res.json(next);
});

// 기자 한 명의 이름과 기사 수를 응답으로 보내기
app.get("/api/reporters/:name", (req, res) => {
    // 요청한 기자 이름으로 기사를 탐색
    const list = articles.filter(a => a.reporter === req.params.name);

    if(list.length === 0) 
        return res.status(404).json({error:"없는 기자"});

    // 기자 이름과, 기자가 작성한 기사 수를 전달
    res.json({reporter: req.params.name, count: list.length});
});

// 요청한 섹션의 조회수 1등 기사의 요청에 응답 보내기 
app.get("/api/sections/:section/top", (req, res) => {
    const top = articles
        .filter(a => a.views !== null && a.section === req.params.section)
        .sort((x, y) => y.views - x.views)[0];  
        // 내림차순 정렬 후 첫 번째 원소 반환

    if(!top) return res.status(404).json({error: "없는 섹션"});
    res.json(top);
});

app.get("/api/stats", (req, res) => {
    res.json({requestCount});
});

app.get("/api/logs", (req, res) => {
    // 파이썬처럼 음수로 슬라이싱이 가능하다.
    //  → 로그 기록 중 최신 기록 3개를 전달 
    res.json(logs.slice(-3));
});
// ----------------------------------------------------------------------

// 에코 기능(메아리)
//  - 클라이언트가 보낸 요청을 그대로 응답으로 보내기
app.post("/api/echo", (req, res) => {
    // express.json() 을 통해 클라이언트가 보낸 본문이 req.body 에 저장
    // req.body 를 그대로 클라이언트에 보내기
    //  → express.json() 을 사용하지 않으면 req.body 는 undefined 이다.
    res.json({received: req.body});
});


// 우리가 지원하지 않는 경로가 요청으로 들어온 경우
app.use((req, res) => {
    res.status(404).json({error: "없는 주소"});
});


// 포트 3000번으로 서버 켜기
app.listen(3000, error => {
    if (error) throw error;
    // Error: listen EADDRINUSE: address already in use :::3000
    console.log("[서버] http://localhost:3000");
});