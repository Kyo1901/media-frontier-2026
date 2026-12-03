// JSX = JavaScript + HTML
//  → 진짜 HTML 코드를 작성하는 것이 아닌
//    JS 로 화면에 그리기 위한 요소를 작성하기 편하게 하기 위한 수단
//  → HTML 태그를 작성하면 Vite 가 JS 로 바꾼다.

function App() {
    // 여러 줄의 HTML 코드를 작성하려면 소괄호를 작성
    //  - HTML 코드는 JS 로 바뀌기 때문에 변수에 저장하는 것도 가능하다.
    const newsCount = <p>0건</p>;
    // return newsCount; 한줄만 반환하는 경우
    const count = 0;

    // HTML 내에 JS 표현식 및 데이터를 삽입하기 위해 중괄호를 작성
    //  → 조건문, 반복문 등을 사용할 수 없다.
    return (
        <>
            <h1>뉴스 목록</h1>
            <p>아직 개발중입니다.</p>
            {newsCount}
            <p>{count === 0 ? "-" : count} 건</p>
        </>
    );
}

export default App;
