// main.js 

// Node 의 파일 시스템 중 파일 읽기를 포함
//  → import, export 문법을 통해 모듈을 읽으려면
//    package.json 내의 type 을 module 로 지정해야한다.
// import { readFile } from "node:fs/promises";

// default 없이 내보내기(export)가 되었기 때문에
// 기능을 받을 때 중괄호로 받아야한다.
import { countSection } from "./count.js";  // 확장자까지 작성!

const articles = [
    { section: "정치"},
    { section: "경제"},
    { section: "사회"},
    { section: "사회"},
];

console.log(countSection(articles, "정치"));    // 1
console.log(countSection(articles, "사회"));    // 2
