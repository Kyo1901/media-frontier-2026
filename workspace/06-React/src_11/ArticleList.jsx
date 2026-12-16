import { useState, useEffect } from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
import TopThree from "./TopThree.jsx";
import SearchForm from "./SearchForm.jsx";
import { useArticleContext } from "./ArticleContext.jsx";

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function ArticleList() {
    const [popularOnly, setPopularOnly] = useState(false);
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);
    
    // 커스텀 훅 두개로 불러오던 것을 컨텍스트로 불러와서 사용한다.
    // const { articles, loading, error, retry } = useArticles();
    // const { search, onType, clear } = useSearch("");

    // readIds 상태로 읽혀진 기사들의 상태를 관리
    // const [readCount, setReadCount] = useState(0);
    // const notify = (delta) => setReadCount((x) => x + delta);

    const { articles, loading, error, retry, search, onType, clear, readIds } = useArticleContext();
    // → toggleRead() 는 여기서 사용할 기능이 아니다.
    // → [읽음] 버튼을 누르면 수행할 기능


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

                {/* onRead 기능을 제거: 컨텍스트에 toggleRead 기능을 통해 관리 */}
                <NewsList articles={matched} />
            </div>
        );

    return (
        <>
            <Header
                // 읽혀진 기사들을 관리하는 배열을 통해 개수 표시
                readCount={readIds.length}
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
