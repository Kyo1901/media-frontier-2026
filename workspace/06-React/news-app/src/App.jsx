import {useState} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";

// 실습할 기사 데이터
import {articles} from "./articles.js"

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    // → true: 인기 기사 목록
    // → false: 전체 기사 목록
    
    // popularOnly 의 상태에 따라 출력할 배열을 선택
    //  → filter: 배열에서 원하는 요소만 선택하여 배열로 생성
    //  → sort: 배열의 요소를 비교하여 정렬 = 원본을 수정

    // 조회수 내림차순으로 정렬
    const sorted = [...articles].sort((a, b) => b.views - a.views);
    const matched = popularOnly ? sorted.filter(a => a.views > 3000) : sorted;
    // → articles(전체 기사 목록) 
    // → sorted(조회수 높은 순으로 정렬된 기사 목록) 
    // → matched(화면에 표시할 기사 목록; 인기 기사 or 전체 기사)


    return (
        <>
            <Header readCount={readCount} visible={matched.length} total={articles.length}/>
            <button onClick={() => setPopularOnly(!popularOnly)}>
                {popularOnly ? "전체 보기" : "인기만 보기"}
            </button>
            {/* 
            <ul>
                {
                    // 배열의 map 을 통해 요소 하나씩 가져와서 HTML 요소로 생성
                    //  - key 는 각 기사의 고유한 값을 설정
                    //    → React 가 어느 카드가 유지되고 수정이 되었는지 판단
                    //  - index 와 같은 순번은 key 로 사용하지 않는다.
                    // articles.map(a => <li key={a.id}>{a.title}</li>)
                    // articles.map(a => <NewsCard key={a.id} {...a} onRead={notify} />)
                    // matched.map(a => <NewsCard key={a.id} {...a} onRead={notify} />)
                    matched.length === 0
                        ? <li className="empty">기사가 없습니다.</li>
                        : matched.map(a => <NewsCard key={a.id} {...a} onRead={notify} />)
                }
            </ul>
            */}

            <NewsList articles={matched} onRead={notify}/>
            <hr />

            {/* 조회수가 5000 이상인 기사만 출력 */}
            <NewsList articles={articles.filter(a => a.views >= 5000)} onRead={notify}/>
            <hr />

            {/* 김예은 기자가 작성한 기사만 출력 */}
            <NewsList articles={articles.filter(a => a.reporter === "김예은")} onRead={notify}/>
        </>
    );
}

export default App;
