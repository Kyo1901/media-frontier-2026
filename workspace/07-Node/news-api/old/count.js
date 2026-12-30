// count.js 
//  - 개수를 세는 기능을 포함하는 모듈

// 섹션의 개수를 반환하는 함수
//  - export 를 통해 외부에서도 사용할 수 있도록 지정
export function countSection(articles, section) {
    // 기사 a 의 섹션과 매개변수의 섹션이 동일한 기사의 개수
    return articles.filter(a => a.section === section).length;
}

// 조회수가 limit 미만인 기사 수를 반환하는 함수(countUnder)
//  - 조회수가 null 인 기사는 제외
export function countUnder(articles, limit) {
    // 기사의 조회수(a.views)가 데이터 상으로 존재해야하며
    // limit 보다 작은 기사 수
    return articles                                             // 순회할 기사 목록
            .filter(a => a.views !== null && a.views < limit)   // 선택할 조건
            .length;                                            // 조건을 만족하는 기사 수 
}
