import {useState} from "react";
import Counter from "./Counter.jsx";
import Header from "./Header.jsx";
import NewsCard from "./NewsCard.jsx";

function App() {
    const [readCount, setReadCount] = useState(0);

    const article1 = {
        title: "여야 예산안 놓고 공방",
        reporter: "조채원",
        views: 3562,
        section: "정치",
        published: "2026-04-01 10:30",
    };
    const article2 = {
        title: "반도체 정책 발표에 촉각",
        reporter: "장지민",
        views: 5159,
        section: "경제",
        published: "2026-04-01 22:40",
    };
    const article3 = {
        title: "K리그 결승 진출",
        reporter: "김예은",
        views: 847,
        section: "스포츠",
        published: "2026-04-02 12:06",
    };



    return (
        <>
            <Header readCount={readCount}/>
            <ul>
                <NewsCard {...article1} onRead={() => setReadCount(x => x + 1)} />
                <NewsCard {...article2} onRead={() => setReadCount(x => x + 1)}/>
                <NewsCard {...article3} onRead={() => setReadCount(x => x + 1)}/>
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
