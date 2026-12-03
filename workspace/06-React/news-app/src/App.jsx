// JSX = JavaScript + HTML
//  → 진짜 HTML 코드를 작성하는 것이 아닌
//    JS 로 화면에 그리기 위한 요소를 작성하기 편하게 하기 위한 수단
//  → HTML 태그를 작성하면 Vite 가 JS 로 바꾼다.

// Header.jsx 파일의 Header 함수를 불러오기
import Header from "./Header.jsx";
import NewsCard from "./NewsCard.jsx";

function App() {
    // 여러 줄의 HTML 코드를 작성하려면 소괄호를 작성
    //  - HTML 코드는 JS 로 바뀌기 때문에 변수에 저장하는 것도 가능하다.
    // const newsCount = <p>0건</p>;
    // return newsCount; 한줄만 반환하는 경우

    // const count = 0;

    // HTML 내에 JS 표현식 및 데이터를 삽입하기 위해 중괄호를 작성
    //  → 조건문, 반복문 등을 사용할 수 없다.
    return (
        <>
            <Header />
            <ul>
                {/* <newsCard /> */}
                {/* → jsx("newsCard", {}) → 소문자로 시작하면 문자열로 처리한다. */}
                {/* → <newscard></newscard> 인 빈 태그가 그려진다. */}

                <NewsCard reporter="조채원" views={3562} />
                {/* → jsx(NewsCard, {}) → 대문자로 해야 컴포넌트로 처리한다. */}
                {/* → NewsCard() 의 반환된 JSX 코드로 그려진다. */}
                <NewsCard />
                <NewsCard />
                <NewsCard />
            </ul>
        </>
    );
}

// header 영역을 그리기 위한 Header 컴포넌트
//  → 컴포넌트의 식별자는 첫 문자부터 대문자로 작성
// function Header() {
//     return (
//         <header>
//             <h1>뉴스 목록</h1>
//         </header>
//     );
// }
// → Header.jsx 로 분리

// function NewsCard() {
//     return <li className="card">...</li>;
// }
// → NewsCard.jsx 로 분리

export default App;
