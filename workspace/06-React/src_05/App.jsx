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

    // 선택된 섹션을 다루기 위한 상태 변수
    const [section, setSection] = useState("");


    const sorted = [...articles].sort((a, b) => b.views - a.views);
    // const matched = popularOnly ? sorted.filter(a => a.views > 3000) : sorted;

    // 검색한 내용을 제목으로 포함하는 기사만 보이도록 검색 기능
    //  → filter()를 통해 검색된 값이 제목에 포함된 기사를 탐색
    //    "여야 예산안 놓고 공방".includes("공방") → true / false
    // 선택된 섹션인 기사만 보이도록 선택 기능
    const matched = sorted
        .filter(a => search === "" || a.title.includes(search))
        .filter(a => section === "" || a.section === section)
        .filter(a => !popularOnly || a.views > 3000)
        // → || 연산자는 단락 평가에 의해 좌측이 true 이면 우측은 수행하지 않고 true
        // → 전체 기사(popularOnly:false)인 경우 조건식에 의해 true 가 되어 모두 선택
        // → 인기 기사(popularOnly:true)인 경우 조건식에 의해 우측 조건에 따라 선택

    // 초기화 버튼을 추가
    function reset() {
        setSearch("");
        setSection("");
        setPopularOnly(false);
    }

    return (
        <>
            <Header
                readCount={readCount}
                visible={matched.length}
                total={articles.length}
            />

            {/* 검색과 필터를 위한 입력 양식 */}
            {/*  → 서버에 전달할 입력 양식이 아니라면 */}
            {/*    기본 이벤트를 제거해야한다. */}
            {/*  → 기본적으로 form 요소의 submit 이벤트에 의해 서버에 전달 */}
            <form onSubmit={e => e.preventDefault()}>
                {/* 제목 검색 */}
                {/*  1. 글자가 바뀔 때마다(onChange) */}
                {/*  2. 이벤트가 발생한 대상의 입력 값(e.target.value)을 */}
                {/*  3. 상태변수 search 에 반영(setSearch(...) */}
                {/*  4. React 가 search 의 상태가 바뀐 것을 감지하고  */}
                {/*     수정된 부분들을 다시 랜더링하여 화면에 표시 */}
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="제목 검색"
                />
                
                {/* 섹션을 선택하기 위한 드롭다운 선택지 */}
                <select value={section} onChange={e => setSection(e.target.value)}>
                    <option value="">전체</option>
                    <option value="정치">정치</option>
                    <option value="경제">경제</option>
                    <option value="사회">사회</option>
                    <option value="문화">문화</option>
                    <option value="스포츠">스포츠</option>
                    <option value="IT">IT</option>
                </select>


                {/* 버튼의 기본 타입이 submit 이기 때문에 */}
                {/* 기능을 다루는 버튼인 경우 button 타입으로 명시 */}
                <button type="button" onClick={() => setPopularOnly(!popularOnly)}>
                    {popularOnly ? "전체 보기" : "인기만 보기"}
                </button>

                {/* 모든 필터를 초기화하고 전체 기사가 보이도록 하는 버튼 */}
                <button type="button" onClick={reset}>초기화</button>

            </form>

            <NewsList articles={matched} onRead={notify} />
        </>
    );
}

export default App;
