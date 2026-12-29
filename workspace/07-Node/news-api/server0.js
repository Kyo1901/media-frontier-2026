// HTTP 서버
import { equal } from "node:assert";
import http from "node:http";

http.createServer((req, res) => {
    // req: 클라이언트가 보낸 요청(request)
    // res: 클라이언트에 보낼 응답(response)
    
    // 클라이언트에 응답을 보낼 때 컨텐츠 정보를 같이 전달
    //  → 인코딩 방식을 UTF-8 로 지정
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    if (req.url === "/") res.end("안녕하세요");
    else if(req.url === "/api/articles") res.end("....");
    else res.end("없는 주소");
}).listen(3000);

