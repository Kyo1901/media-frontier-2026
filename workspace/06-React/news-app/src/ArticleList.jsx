import { useState, useEffect } from "react";
import { useArticles } from "./useArticles.js";
import { useSearch } from "./useSearch.js";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
import TopThree from "./TopThree.jsx";
import SearchForm from "./SearchForm.jsx";
import { useArticleContext } from "./ArticleContext.jsx";

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function ArticleList() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);
    
    // 커스텀 훅 두개로 불러오던 것을 컨텍스트로 불러와서 사용한다.
    // const { articles, loading, error, retry } = useArticles();
    // const { search, onType, clear } = useSearch("");
    
    const { articles, loading, error, retry, search, onType, clear } = useArticleContext();


    const [sort, setSort] = useState("최신");

    const sorted = [...articles].sort((a, b) =>
        sort === "조회"
            ? b.views - a.views
            : b.published.localeCompare(a.published),
    );

    const matched = sorted
        .filter((a) => search === "" || a.title.includes(search))
        .filter((a) => section === "" || a.section === section)
        .filter((a) => !popularOnly || a.views > 3000);

    const countOf = (s) => articles.filter((a) => a.section === s).length;

    function reset() {
        clear();
        setSection("");
        setPopularOnly(false);
        setSort("최신");
    }

    useEffect(() => {
        document.title = search === "" ? "뉴스 목록" : `검색: ${search}`;
    }, [search]);

    let body;
    if (loading) body = <p className="loading">불러오는 중...</p>;
    else if (error !== "")
        body = (
            <div className="error">
                <p>{error}</p>
                <button type="button" onClick={retry}>
                    다시 시도
                </button>
            </div>
        );
    else
        body = (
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

            <SearchForm
                search={search}
                onType={onType}
                sections={SECTIONS}
                countOf={countOf}
                section={section}
                onSection={(e) => setSection(e.target.value)}
                sort={sort}
                onSort={(e) => setSort(e.target.value)}
                popularOnly={popularOnly}
                onTogglePopular={() => setPopularOnly(!popularOnly)}
                onReset={reset}
            />

            <button type="button" onClick={() => setIsOnAuto(!isOnAuto)}>
                {isOnAuto ? "자동 갱신 끄기" : "자동 갱신 켜기"}
            </button>
            {isOnAuto && <AutoRefresh increase={increase} />}
            {body}
        </>
    );
}

export default ArticleList;
