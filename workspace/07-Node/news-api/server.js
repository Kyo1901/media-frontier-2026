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
let articles = JSON.parse(await readFile("articles.json", "utf-8"));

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

/**
 * JSON 본문 미들웨어. 요청 본문의 JSON 을 읽고 req.body 에 저장한다.\
 * Content-Type 이 application/json 인 요청만 읽는다.
 */
app.use(express.json());

/**
 * 정적 파일 미들웨어. public 폴더의 HTML, CSS, JS, 이미지를 보낸다.\
 * 첫 화면(/)은 public/index.html 이 맡는다.
 */
app.use(express.static("public"));

/**
 * 기사 목록을 보낸다.\
 * 섹션으로 거르고 제한된 수만 보낸다.
 * 
 * @route GET /api/articles
 * @param {string} [req.query.section]  섹션 이름. 없으면 모든 섹션
 * @param {string} [req.query.sort]     정렬 기준. views 이면 조회수 높은 순. null 은 제외
 * @param {number} [req.query.limit]    보낼 건수. 없으면 전부
 * @return {Article[]}                  200 기사 배열. 맞는 기사가 없으면 빈 배열
 * 
 * @example
 * GET /api/articles
 * GET /api/articles?section=스포츠
 * GET /api/articles?section=스포츠&limit=5
 * GET /api/articles?sort=views&limit=5
 */
app.get("/api/articles", (req,res) => {
    const section = req.query.section;
    const sort = req.query.sort;
    const limit = Number(req.query.limit) || articles.length;

    let list = section ? articles.filter(a => a.section === section) : articles;

    if(sort === "views") { 
        list = list.filter(a => a.views !== null).sort((x, y) => y.views - x.views);
    }

    res.json(list.slice(0, limit));
});

/**
 * 새 기사를 추가한다.
 * 
 * @route POST /api/articles
 * @param {Object} req.body     새 기사의 내용(id 제외)
 * @returns {Article}           201 새 기사(id 포함)
 */
app.post("/api/articles", (req, res) => {
    // 기사 데이터가 온전히 왔는지 확인
    if (!req.body.title) return res.status(400).json({error: "제목이 없습니다."});

    const created = {
        id: Math.max(...articles.map(a => a.id)) + 1,
        ...req.body
    };
    articles.push(created);
    res.status(201).json(created);  // 200
});


/**
 * 기사 한 건을 보낸다.
 * 
 * @route GET /api/articles/:id
 * @param {string} req.param.id 기사 번호
 * @return {Article}            200 기사
 * @return {{error: string}}    404 없는 기사
 */
app.get("/api/articles/:id", (req, res) => {
    const one = articles.find(a => a.id === Number(req.params.id));
    if(!one) return res.status(404).json({error: "없는 기사"});
    res.json(one);
});

/**
 * 기사 하나를 고친다.
 * 
 * @route PUT /api/articles/:id
 * @param {string} req.params.id    기사 번호
 * @param {Object} req.body         고칠 칸만 담은 객체
 * @returns {Articles}              200 고친 기사
 * @returns {{error: string}}       404 없는 기사
 */
app.put("/api/articles/:id", (req, res) => {
    const id = Number(req.params.id);
    const one = articles.find((a) => a.id === id);
    if (!one) return res.status(404).json({ error: "없는 기사" });

    // 기사 데이터가 온전히 왔는지 확인
    //  → POST 처럼  !req.body.title 으로 검사할 경우
    //    제목이 전달되지 않은 경우도 처리될 수 있다.
    //  → 해당 라우트에서는 고칠 속성만 받기 때문에 전달되지 않는 속성이 있을 수 있음 
    if (req.body.title === "")
        return res.status(400).json({ error: "제목이 없습니다." });

    const updated = { ...one, ...req.body };
    articles = articles.map((a) => (a.id === id ? updated : a));
    res.json(updated);
});

/**
 * 기사 하나를 지운다.
 * 
 * @route DELETE /api/articles/:id
 * @param {string} req.params.id    기사 번호
 * @returns {void}                  204 본문 없음
 * @returns {{error: string}}       404 없는 기사
 */
app.delete("/api/articles/:id", (req, res) => { 
    const id = Number(req.params.id);
    if(!articles.some(a => a.id === id)) 
        return res.status(404).json({ error: "없는 기사" });
    articles = articles.filter(a => a.id !== id);
    res.sendStatus(204);
});

/**
 * 기자별 기사 건 수를 많은 순으로 보낸다.
 * 
 * @route GET /api/reporters
 * @return {{reporter:string, count: number}[]}  200 기자 이름과 기사 수의 배열
 */
app.get("/api/reporters", (req, res) => {
    const counts = {};
    for (const a of articles)
        counts[a.reporter] = (counts[a.reporter] || 0) + 1;
    const list = Object.entries(counts) // 객체 → 배열
        .map(([reporter, count]) => ({ reporter, count }))
        .sort((x, y) => y.count - x.count);
    res.json(list);
});

/**
 * 기자 한 명의 이름과 기사 건 수를 보낸다.
 * 
 * @route GET /api/reporters/:name
 * @param {string} req.param.name               기자 이름
 * @return {{reporter: string, count: number}}  200 기자 이름과 기사 건 수
 * @return {{error: string}}                    404 없는 기자
 */
app.get("/api/reporters/:name", (req, res) => {
    const list = articles.filter((a) => a.reporter === req.params.name);
    if (list.length === 0) return res.status(404).json({ error: "없는 기자" });
    res.json({ reporter: req.params.name, count: list.length });
});

/**
 * 서버가 뜬 뒤 받은 요청 수를 보낸다.
 * 
 * @route GET /api/stats
 * @return {{requestCount: number}} 200 요청 수
 */
app.get("/api/stats", (req, res) => {
    res.json({requestCount});
});

/**
 * 받은 본문을 그대로 돌려보낸다.
 * 
 * @route POST /api/echo
 * @param {Object} req.body     요청 본문
 * @returns {{received: Object}}  200 받은 본문
 */
app.post("/api/echo", (req, res) => {
    res.json({received: req.body});
});

/**
 * 404 미들웨어. 위의 어느 라우트에도 받지 않은 요청에 응답한다.\
 * 반드시 라우트보다 아래에 작성이 되어야한다.
 * 
 * @param {express.Request}  req    요청
 * @param {express.Response} res    응답
 * @returns {{error: string}}       404 없는 주소
 */
app.use((req, res) => {
    res.status(404).json({error: "없는 주소"});
});

/**
 * 3000번 포트에서 서버를 실행한다.
 * @param {Error} [error] 포트를 이미 쓰고 있으면 EADDRINUSE 오류가 들어온다.
 * @returns {void}
 */
app.listen(3000, error => {
    if (error) throw error;
    console.log("[서버] http://localhost:3000");
}); 