import {useState} from "react";
import Header from "./Header.jsx";
import NewsCard from "./NewsCard.jsx";

// 실습할 기사 데이터
import {articles} from "./articles.js"

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);

    return (
        <>
            <Header readCount={readCount}/>
            <ul>
                {
                    // 배열의 map 을 통해 요소 하나씩 가져와서 HTML 요소로 생성
                    //  - key 는 각 기사의 고유한 값을 설정
                    //    → React 가 어느 카드가 유지되고 수정이 되었는지 판단
                    //  - index 와 같은 순번은 key 로 사용하지 않는다.
                    // articles.map(a => <li key={a.id}>{a.title}</li>)
                    articles.map(a => <NewsCard key={a.id} title={a.title} />)
                }
            </ul>
            <hr />

            {/* <button onClick={sayHi}>안녕!</button> */}
            {/* <button onClick={sayHi()}>안녕!</button> */}
            {/* → 소괄호를 이용할 경우 함수를 바로 호출하기 때문에 */}
            {/*   이벤트 연결이 되지 않는다. */}
            {/* → 함수를 호출한 뒤 결과 값이 없기 때문에 */}
            {/*   버튼을 클릭해도 아무 반응이 없다. */}

            {/* 화살표 함수를 이용하여 함수의 코드를 바로 전달 */}
            {/* <button
                onClick={() => {
                    alert("반갑습니다.");
                }}
            >
                반갑습니다!
            </button> */}

            {/* 카운트가 증가하는 버튼 */}
            {/* <Counter /> */}
        </>
    );
}

// function sayHi() {
//     alert("안녕!");
// }

export default App;
