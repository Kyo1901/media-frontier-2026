import {useState} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";

// 실습할 기사 데이터
import {articles} from "./articles.js"

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);

    // 입력된 검색을 다루기 위한 상태 변수
    const [search, setSearch] = useState("");
   
    const sorted = [...articles].sort((a, b) => b.views - a.views);
    const matched = popularOnly ? sorted.filter(a => a.views > 3000) : sorted;

    return (
        <>
            <Header readCount={readCount} visible={matched.length} total={articles.length}/>

            {/* 검색과 필터를 위한 입력 양식 */}
            <form>
                {/* 제목 검색 */}
                {/*  1. 글자가 바뀔 때마다(onChange) */}
                {/*  2. 이벤트가 발생한 대상의 입력 값(e.target.value)을 */}
                {/*  3. 상태변수 search 에 반영(setSearch(...) */}
                {/*  4. React 가 search 의 상태가 바뀐 것을 감지하고  */}
                {/*     수정된 부분들을 다시 랜더링하여 화면에 표시 */}
                <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/>
            </form>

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
        </>
    );
}

export default App;
