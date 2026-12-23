import { useState, useEffect } from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
import TopThree from "./TopThree.jsx";
import SearchForm from "./SearchForm.jsx";
import { useArticleContext } from "./ArticleContext.jsx";
import ReloadButton from "./ReloadButton.jsx";

// Context 에서 분리된 useSearch 를 포함
import { useSearch } from "./useSearch.js";

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function ArticleList() {
    const [popularOnly, setPopularOnly] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const increase = () => setSeconds((x) => x + 1);
    const [isOnAuto, setIsOnAuto] = useState(false);

    // 일정시간마다 자동 생긴을 위해 retry 를 추가로 반환
    const { articles, loading, error, readIds, favIds, retry } = useArticleContext();
    const {
        search,
        onType,
        onTypeEnd,
        clear,
        sort,
        onSort,
        section,
        onSection,
    } = useSearch();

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
        ...matched.filter((a) => favIds.includes(a.id)), // 즐겨찾기 된 기사
        ...matched.filter((a) => !favIds.includes(a.id)), // 즐겨찾기가 안된 기사
    ];

    // 세션별 건수 - 모든 기사들을 기준으로 가져온다.
    const countOf = (s) => articles.filter((a) => a.section === s).length;

    // 각 세션의 기사 수를 하나의 문자열로 연결
    const counts = SECTIONS.map((s) => s + " " + countOf(s)) // 섹션 종류 // 섹션 별 개수를 배열로 생성
        .join(" · "); // 배열의 요소들을 하나의 문자열로 연결

    // 기자별로 묶기
    let reporters = [];
    articles.forEach((a) => {
        // 기자 목록(reporters)에 없으면 추가
        if (!reporters.includes(a.reporter))
            reporters = [...reporters, a.reporter];
    });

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
                {/* <ReloadButton>새로 받기</ReloadButton> */}
                <p className="counts">{counts}</p>
                <TopThree articles={articles} />
                <NewsList articles={shown} />
                <hr />
                <ul className="reporters">
                    {reporters.map((r) => (
                        <li key={r}>
                            {r}
                            <ul>
                                {articles
                                    .filter(a => a.reporter === r)
                                    .map(a => <li key={a.id}>{a.title}</li>)}
                            </ul>
                        </li>
                    ))}
                </ul>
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
            <div className="toolbar">
                <SearchForm
                    search={search}
                    onType={onType}
                    onTypeEnd={onTypeEnd} // >> onTypeEnd 추가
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

                <div className="actions">
                    <button
                        type="button"
                        className="btn"
                        onClick={() => setIsOnAuto(!isOnAuto)}
                    >
                        {isOnAuto ? "자동 갱신 끄기" : "자동 갱신 켜기"}
                    </button>
                    {isOnAuto && <AutoRefresh increase={increase} refresh={retry} />}
                    <ReloadButton>새로 받기</ReloadButton>
                </div>
            </div>

            {body}
        </>
    );
}

export default ArticleList;
