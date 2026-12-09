import {useState, useEffect} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";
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

    // 타이머 종류
    //  setTimeout(func, ms): ms 뒤에 func 을 수행하는 타이머 등록
    //  setInterval(func, ms): ms 마다 func 을 수행하는 타이머 등록

    // 1초 뒤에 로그를 출력하는 타이머를 등록
    // setTimeout(() => console.log("Timeout Timer!"), 1000);
    
    // 1초 마다 로그를 출력하는 타이머를 등록
    //  → 언젠가는 종료시킬 타이머라면 타이머 ID 를 저장
    // const id = setInterval(() => console.log("Interval Timer!"), 1000);
    // clearInterval(id); // 타이머 ID 를 전달하여 타이머를 해제 = 종료

    // useEffect(() => {
    //     setInterval(() => console.log("Interval Timer!"), 1000);
    // }, [search]);
    // → React 는 한 번 표시하고, 정리하고, 다시 표시한다.
    // → 표시할 때 마다 타이머를 등록하기 때문에 최소 2개가 수행 
    // → 의존성 배열에 search 같은 상태 변수가 있는 경우
    //   값이 바뀔 때 마다 타이머가 등록

    // 이를 방지하기 위해 return 을 통해 정리 함수를 반환
    //  정리 함수
    //   → effect 가 끝나고 바로 수행되는 함수는 아니다.
    //   → React 가 정리 함수를 받아뒀다가 때가 됐을 때 수행
    //      - 의존성 배열의 값이 바뀌어서 effect 가 다시 실행할 때
    //          다음 effect 가 수행될 때 이전 effect 에서 전달한 정리 함수를 호출
    //      - 화면에서 사라질 때(언마운트) 정리 함수를 호출
    // useEffect(() => {
    //     const id = setInterval(() => console.log("Interval Timer!"), 1000);
    //     return () => clearInterval(id);
    // }, [search]);
    
    // 1초 단위 시간을 표시하기 위한 상태 변수
    //  = 1초마다 1씩 증가
    const [seconds, setSeconds] = useState(0);
    const [isOnAuto, setIsOnAuto] = useState(false);
    const increase = () => setSeconds(x => x +1);

    // -----------------------------------------------------------------------
    return (
        <>
            {/* <h2>Count: {count}</h2> */}
            <Header
                readCount={readCount}
                visible={matched.length}
                total={articles.length}
                seconds={seconds}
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

            {/* ----------------------------------------------------- */}
            {/* 자동 갱신 켜기/끄기 버튼을 추가 */}
            {/*  - 버튼 상태에 따라 AutoRefresh 가 표시되거나 사라지도록 한다. */}
            {/*  - 초 단위 시간이 Header 에 표시되도록 한다. */}

            {/* 자동 갱신 여부에 따라 버튼의 내부 문자를 결정 */}
            <button type="button" onClick={() => setIsOnAuto(!isOnAuto)}>
                {isOnAuto ? "자동 갱신 끄기" : "자동 갱신 켜기"}
            </button>
            {/* 자동 갱신 여부에 따라 생성 여부를 결정 */}
            {/*  → isOnAuto 가 false 이면 AutoRefresh 컴포넌트가 사라지면서 */}
            {/*    Effect 의 정리함수가 호출되어 타이머가 해제 */}
            {/* {isOnAuto ? <AutoRefresh increase={increase}/>: null} */}
            {isOnAuto && <AutoRefresh increase={increase}/>}
            {/* ----------------------------------------------------- */}
        
            <NewsList articles={matched} onRead={notify} />
        </>
    );
}

export default App;
