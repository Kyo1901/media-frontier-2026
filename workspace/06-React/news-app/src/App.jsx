import {useState, useEffect} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";

// 커스텀 훅 실습 데모 파일
import OnlineBadge from "./lecture_demo/OnlineBadge.jsx";
import ScrapButton from "./lecture_demo/ScrapButton.jsx"
import FormDemo from "./lecture_demo/FormDemo.jsx";

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const [isOnAuto, setIsOnAuto] = useState(false);
    const [articles, setArticles] = useState([]);
    const increase = () => setSeconds((x) => x + 1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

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

    useEffect(() => {
        async function load() {
            setLoading(true);
            setError("");
            try {
                await new Promise(r => setTimeout(r, 1000));
                const r = await fetch("./articles.json");
                if (!r.ok) throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                setArticles(await r.json());
            } catch(e) { 
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [retry]);

    let body;
    if(loading) body = <p className="loading">불러오는 중...</p>;
    else if (error !== "") body = (
        <div className="error">
            <p>{error}</p>
            <button type="button" onClick={() => setRetry(x => x + 1)}>다시 시도</button>
        </div>
    )
    else body = <NewsList articles={matched} onRead={notify} />;

    return (
        <>
            <OnlineBadge/>
            <ScrapButton/>
            <FormDemo/>

            <hr />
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
