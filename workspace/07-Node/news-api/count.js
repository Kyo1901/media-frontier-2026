// count.js 
//  - 개수를 세는 기능을 포함하는 모듈

// 섹션의 개수를 반환하는 함수
//  - export 를 통해 외부에서도 사용할 수 있도록 지정
export function countSection(articles, section) {
    // 기사 a 의 섹션과 매개변수의 섹션이 동일한 기사의 개수
    return articles.filter(a => a.section === section).length;
}
