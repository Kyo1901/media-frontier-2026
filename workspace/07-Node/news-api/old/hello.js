// hello.js: JavaScript 파일

// Node 에서도 Console 을 통해 출력할 수 있다.
//  → 단, 개발자 도구가 아닌 터미널에 출력
console.log("안녕하세요!");

// 브라우저에서 요소 조작이나 타이머 등을 다루기 위한
// 두 객체를 Node 에서는 사용할 수 없다.
//  → 브라우저가 생성하는 객체이기 때문에.
console.log(typeof document, typeof window);

/*
const h1 = document.querySelector("h1");

C:\dev\workspace\07-Node\news-api\hello.js:12   < 오류 발생 파일
const h1 = document.querySelector("h1");        < 오류 발생 위치
           ^

ReferenceError: document is not defined         < 오류 발생 원인
*/