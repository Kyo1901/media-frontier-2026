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
    
    // 검색 관련 상태 변수는 Context 에서 제외했기 때문에 분리
    // const { articles, loading, error, search, onType, clear, readIds } = useArticleContext();
    // const [sort, setSort] = useState("최신");
    // const [section, setSection] = useState("");
    const { articles, loading, error, readIds } = useArticleContext();
    const { search, onType, onTypeEnd,clear, sort, onSort, section, onSection} = useSearch();
    // → 현재 컴포넌트 내에서 setSort() 를 onSort() 로 치환
    // → reset() 함수 내에서 정렬을 초기화하지 않는다. = 명령어 삭제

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
                <NewsList articles={matched} />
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
