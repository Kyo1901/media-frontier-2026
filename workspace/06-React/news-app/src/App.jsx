import {useState, useEffect} from "react";
import { useArticles } from "./useArticles.js";
import { useSearch } from "./useSearch.js";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
import TopThree from "./TopThree.jsx";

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

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function App() {

    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);
    const {articles, loading, error, retry} = useArticles();
    const {search, onType, clear} = useSearch("");

    // 기사 정렬 방식을 저장할 상태 변수
    const [sort, setSort] = useState("최신");

    // 날짜 순으로 정렬을 하기 위한 표현식 수정
    //  날짜 최신순: 날짜 값이 큰 기사가 왼쪽에 배치
    const sorted = [...articles].sort((a, b) => 
        sort === "조회"
            ? b.views - a.views
            : b.published.localeCompare(a.published)
    );

    const matched = sorted
        .filter((a) => search === "" || a.title.includes(search))
        .filter((a) => section === "" || a.section === section)
        .filter((a) => !popularOnly || a.views > 3000);

    // 섹션 별 기사 건수를 구하는 함수
    const countOf = (s) => articles.filter((a) => a.section === s).length;  

    function reset() {
        clear();
        setSection("");
        setPopularOnly(false);
        // 초기화할 때 정렬 방식도 기본 정렬 방식인 최신순으로 초기화
        setSort("최신");
    }

    useEffect(() => {
        document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    }, [search]);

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
    else body = (
        // 기사 목록을 표시할 때 많이 본 기사 목록도 같이 표시된다.
        <div>
            <TopThree articles={articles} />
            <NewsList articles={matched} onRead={notify} />
        </div>
    );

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
                    onChange={onType}
                    placeholder="제목 검색"
                />

                <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                >
                    <option value="">전체</option>
                    {/* key 는 넣어줘야 식별이 가능하다. */}
                    {/*  → 그래야 React 가 변화를 감지하고 리렌더링을 한다. */}
                    {SECTIONS.map((s) => (
                        <option key={s} value={s}>
                            {s} ({countOf(s)})
                        </option>
                    ))}
                </select>

                {/* 정렬(sort) 방식 */}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="최신">최신순</option>
                    <option value="조회">조회순</option>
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
