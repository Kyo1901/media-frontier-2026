import { useState, useEffect } from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
import TopThree from "./TopThree.jsx";
import SearchForm from "./SearchForm.jsx";
import { useArticleContext } from "./ArticleContext.jsx";
import ReloadButton from "./ReloadButton.jsx";

// Context 에서 분리된 useSearch 를 포함
import {useSearch} from './useSearch.js'

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function ArticleList() {
    const [popularOnly, setPopularOnly] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);
    
    // 즐겨찾기된 기사 목록을 반환
    const { articles, loading, error, readIds, favIds } = useArticleContext();
    const { search, onType, onTypeEnd,clear, sort, onSort, section, onSection} = useSearch();

    const sorted = [...articles].sort((a, b) =>
        sort === "조회"
            ? b.views - a.views
            : b.published.localeCompare(a.published),
    );
    const matched = sorted
        .filter((a) => search === "" || a.title.includes(search))
        .filter((a) => section === "" || a.section === section)
        .filter((a) => !popularOnly || a.views > 3000);

    // 정렬과 필터를 모두 거친 기사 목록 내에서 즐겨찾기 여부로 나눈다.
    //  → NewsList 에 전달
    const shown = [
        ...matched.filter(a => favIds.includes(a.id)),  // 즐겨찾기 된 기사
        ...matched.filter(a => !favIds.includes(a.id)), // 즐겨찾기가 안된 기사
    ];

    const countOf = (s) => articles.filter((a) => a.section === s).length;

    function reset() {
        clear();
        setPopularOnly(false);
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
                {/* <button type="button" className="btn" onClick={retry}> 다시 시도</button> */}
                <ReloadButton>다시 시도</ReloadButton>
            </div>
        );
    else
        body = (
            <div>
                {/* <button type="button" className="btn" onClick={retry}>새로 받기</button> */}
                <ReloadButton>새로 받기</ReloadButton>
                <TopThree articles={articles} />
                <NewsList articles={shown} />
            </div>
        );

    return (
        <>
            <Header
                readCount={readIds.length}
                visible={matched.length}
                total={articles.length}
                seconds={seconds}
                loading={loading}
            />

            <SearchForm
                search={search}
                onType={onType}
                onTypeEnd={onTypeEnd}   // >> onTypeEnd 추가
                sections={SECTIONS}
                countOf={countOf}
                section={section}
                onSection={onSection}
                sort={sort}
                onSort={onSort}
                popularOnly={popularOnly}
                onTogglePopular={() => setPopularOnly(!popularOnly)}
                onReset={reset}
            />

            <button type="button" className="btn" onClick={() => setIsOnAuto(!isOnAuto)}>
                {isOnAuto ? "자동 갱신 끄기" : "자동 갱신 켜기"}
            </button>
            {isOnAuto && <AutoRefresh increase={increase} />}
            {body}
        </>
    );
}

export default ArticleList;
