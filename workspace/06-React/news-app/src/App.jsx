import {useState, useEffect} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import {articles} from "./articles.js"

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [section, setSection] = useState("");

    const sorted = [...articles].sort((a, b) => b.views - a.views);
    const matched = sorted
        .filter((a) => search === "" || a.title.includes(search))
        .filter((a) => section === "" || a.section === section)
        .filter((a) => !popularOnly || a.views > 3000);

    function reset() {
        setSearch("");
        setSection("");
        setPopularOnly(false);
    }
    // -----------------------------------------------------------------------
    // const [count, setCount] = useState(0);
    // useEffect( () => { setCount(count + 1)} );
    // → 컴포넌트의 마운트가 끝나면 기능을 수행
    // → 컴포넌트 내의 정보 수정이 감지되면 기능을 수행()

    // useEffect(() => {
    //     console.count("[빈배열] 수행!");
    //     return () => console.log("[빈배열] 정리!");
    // }, []);
    // [빈배열] 수행!
    // [빈배열] 수행!
    // → React 일단 한 번 돌리고, 정리하고, 다시 돌린다.
    
    // 탭 이름에 검색한 내용을 표시
    //  - 검색한 내용이 없는 경우에는 "뉴스 목록"을 표시
    useEffect(() => {
        // 검색한 내용(search)가 빈 값("")이면 "뉴스 목록"
        // 그렇지 않으면 "검색: ~"
        document.title = search === "" ? "뉴스 목록": `검색: ${search}`;
        
    }, [search]);

    // -----------------------------------------------------------------------
    return (
        <>
            {/* <h2>Count: {count}</h2> */}
            <Header
                readCount={readCount}
                visible={matched.length}
                total={articles.length}
            />

            <form onSubmit={(e) => e.preventDefault()}>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="제목 검색"
                />

                <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                >
                    <option value="">전체</option>
                    <option value="정치">정치</option>
                    <option value="경제">경제</option>
                    <option value="사회">사회</option>
                    <option value="문화">문화</option>
                    <option value="스포츠">스포츠</option>
                    <option value="IT">IT</option>
                </select>

                <button
                    type="button"
                    onClick={() => setPopularOnly(!popularOnly)}
                >
                    {popularOnly ? "전체 보기" : "인기만 보기"}
                </button>

                <button type="button" onClick={reset}>
                    초기화
                </button>
            </form>

            <NewsList articles={matched} onRead={notify} />
        </>
    );
}

export default App;
