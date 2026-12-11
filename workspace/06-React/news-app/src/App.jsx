import {useState, useEffect} from "react";
import { useArticles } from "./useArticles.js";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
/*
    App 컴포넌트의 코드 길이가 너무 길다.
      → 화면에 보여지는 루트 컴포넌트이기 때문에 여러 컴포넌트와 Effect 등이 있다.
      → App 에서 분리 가능한 로직을 훅으로 분리 → 기사 목록을 가져오는 기능
      → 기사 목록을 불러오기 위한 기능에서 사용되는 상태 변수
         1. articles: 기사 목록을 저장하는 배열
         2. loading: 로딩 상태
         3. error: 에러 여부(값: 에러 메세지)
         4. retry: 재시도 여부(값: 횟수)
        기사 목록을 불러오기 위한 기능인 Effect
         1. fetch 로 불러오는 Effect
*/

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);
    // const [articles, setArticles] = useState([]);
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState("");
    // const [retry, setRetry] = useState(0);
    const {articles, loading, error, retry} = useArticles();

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

    useEffect(() => {
        document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    }, [search]);

    // useEffect(() => {
    //     async function load() {
    //         setLoading(true);
    //         setError("");
    //         try {
    //             await new Promise(r => setTimeout(r, 1000));
    //             const r = await fetch("./articles.json");
    //             if (!r.ok) throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
    //             setArticles(await r.json());
    //         } catch(e) { 
    //             setError(e.message);
    //         } finally {
    //             setLoading(false);
    //         }
    //     }
    //     load();
    // }, [retry]);

    let body;
    // 상태 변수에 따라 UI 가 달라진다.
    // → UI 를 결정하는 것은 훅에 올 수 없다.
    if(loading) body = <p className="loading">불러오는 중...</p>;
    else if (error !== "") body = (
        <div className="error">
            <p>{error}</p>
            <button type="button" onClick={retry}>다시 시도</button>
        </div>
    )
    else body = <NewsList articles={matched} onRead={notify} />;

    return (
        <>
            <Header
                readCount={readCount}
                visible={matched.length}
                total={articles.length}
                seconds={seconds}
                loading={loading}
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

            <button type="button" onClick={() => setIsOnAuto(!isOnAuto)}>
                {isOnAuto ? "자동 갱신 끄기" : "자동 갱신 켜기"}
            </button>
            {isOnAuto && <AutoRefresh increase={increase} />}

            {body}
        </>
    );
}

export default App;
