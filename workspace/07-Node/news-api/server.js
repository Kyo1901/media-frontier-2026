/**
 * @file 뉴스 기사 API
 * 
 * 기사 목록을 거르고, 정렬하고, 자르는 일은 모두 GET /api/articles 가 맡는다.
 */
import express from "express";
import { readFile } from "node:fs/promises";

/**
 * 기사 한 건
 * @typedef {Object} Article
 * @property {number} id                기사 번호
 * @property {string} title             기사 제목
 * @property {string} section           섹션 이름
 * @property {string} reporter          기자 이름
 * @property {string} published_at      발행 일시
 * @property {number|null} views        조회수, 기록 없으면 null
 */

/**
 * articles.json 에서 읽은 기사 전체 목록.\
 * 서버가 실행할 때 한 번 읽는다.
 * @type {Article[]}
 */
const articles = JSON.parse(await readFile("articles.json", "utf-8"));

/** Express 서버 */
const app = express();    

/**
 * 로그 미들웨어. 모든 요청의 시각, 메서드, 주소를 터미널에 출력
 * @param {express.Request}      req     요청
 * @param {express.Response}     res     응답
 * @param {express.NextFunction} next   다음 단계로 넘어가는 함수
 * @return {void}
 */
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();
    console.log("[로그]", time, req.method, req.url);
    next();
});

/**
 * 서버 실행 뒤 받은 요청 수
 * @type {number}
 */
let requestCount = 0;

/**
 * 요청 횟수 미들웨어. 요청이 올 때마다 requsetCount 를 1 늘린다.\
 * 정적 파일 요청도 세도록 express.static 보다 위에 둔다.
 * @param {express.Request}      req     요청
 * @param {express.Response}     res     응답
 * @param {express.NextFunction} next   다음 단계로 넘어가는 함수
 * @return {void}
 */
app.use((req, res, next) => {
    requestCount++;
    next();
});


const logs = [];
app.use((req, res, next) => {
    logs.push({method: req.method, url: req.url});
    next();
});


app.use(express.json());

app.use(express.static("public"));



app.get("/api/articles", (req,res) => {
    const section = req.query.section;

    const limit = Number(req.query.limit) || articles.length;
    
    const list = section ? articles.filter(a => a.section === section) : articles;

    res.json(list.slice(0, limit));
});

app.get("/api/articles/:id", (req, res) => {
    const one = articles.find(a => a.id === Number(req.params.id));

    if(!one) return res.status(404).json({error: "없는 기사"});

    res.json(one);
});

app.get("/api/reporters", (req, res) => {
    const counts = {};
    for (const a of articles)
        counts[a.reporter] = (counts[a.reporter] || 0) + 1;

    const list = Object.entries(counts) // 객체 → 배열
        .map(([reporter, count]) => ({ reporter, count }))
        .sort((x, y) => y.count - x.count);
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

app.get("/api/articles/:id/next", (req, res) => {
    const nextId = Number(req.params.id) + 1;
    const next = articles.find(a => a.id === nextId);
    if(!next) return res.status(404).json({error: "다음 기사 없음"});
    res.json(next);
});

app.get("/api/reporters/:name", (req, res) => {
    const list = articles.filter(a => a.reporter === req.params.name);
    if(list.length === 0) 
        return res.status(404).json({error:"없는 기자"});

    res.json({reporter: req.params.name, count: list.length});
});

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
    res.json(logs.slice(-3));
});
// ----------------------------------------------------------------------

app.post("/api/echo", (req, res) => {
    res.json({received: req.body});
});


app.use((req, res) => {
    res.status(404).json({error: "없는 주소"});
});


app.listen(3000, error => {
    if (error) throw error;
    console.log("[서버] http://localhost:3000");
});