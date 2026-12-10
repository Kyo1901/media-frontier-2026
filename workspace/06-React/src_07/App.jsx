import {useState, useEffect} from "react";
import Header from "./Header.jsx";
import NewsList from "./NewsList.jsx";
import AutoRefresh from "./AutoRefresh.jsx";

function App() {
    const [readCount, setReadCount] = useState(0);
    const notify = (delta) => setReadCount((x) => x + delta);
    const [popularOnly, setPopularOnly] = useState(false);
    const [search, setSearch] = useState("");
    const [section, setSection] = useState("");
    const [seconds, setSeconds] = useState(0);
    const [isOnAuto, setIsOnAuto] = useState(false);
    const increase = () => setSeconds((x) => x + 1);

    // 기사 목록을 저장하기 위한 상태 변수
    const [articles, setArticles] = useState([]);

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

    // -----------------------------------------------------------------
    // fetch 로 json 파일 요청하기
    // → effect 에 전달하는 함수에 async 를 붙이면 안된다.
    // → async 함수는 반환 값이 Promise 를 반환한다.
    //   → Effect 는 결과로 정리함수를 받아야하는데 Promise 받아서
    //     오류가 발생한다.
    // useEffect(async () => {
    //     const r = await fetch("./articles.json");
    //     console.log(r);
    // }, []);

    /*
    useEffect(() => {
        console.log("Effect 실행");
        return () => { console.log("Effect 정리"); };
        // → 전달된 함수의 반환 값은 Effect 의 정리 함수
        // → Effect 의 타이머, 서버 관련 리소스를 해제하기 위한 함수
    }, []);
    */

    // 로딩 상태 여부를 저장하기 위한 상태 변수
    //  true: 로딩 중
    //  false: 로딩 끝(성공인지 실패인지는 알 수 없다.)
    const [loading, setLoading] = useState(true);

    // 에러 메세지를 저장하기 위한 상태 변수
    const [error, setError] = useState("");

    // 다시 시도를 감지하기 위한 상태 변수
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        async function load() {
            setLoading(true);
            setError("");
            try {
                // 서버 지연을 대비하기 위해 타이머를 등록
                await new Promise(r => setTimeout(r, 1000));
                // 주소를 통해 json 파일 요청
                const r = await fetch("./articles.json");

                // 정상적으로 응답을 받았는지 검사
                //  - ok 가 아니면 에러를 발생시킨다.
                if (!r.ok) throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                
                // json 형식의 데이터로 변환
                // const list = await r.json();
                // setArticles(list);
                setArticles(await r.json());
            } catch(e) { 
                setError(e.message);
            } finally {
                // 성공하든 실패하든 무조건 로딩을 끈다.
                // 도중에 함수가 종료가 되어도 로딩을 끈다.
                setLoading(false);
            }
        }
        load();
    }, [retry]); // → retry 값이 바뀔 때 마다 새 Effect 를 수행

    // 불러온 파일 상태에 따라 화면에 다르게 표시
    //  - 로딩 중
    //  - 에러 발생
    //  - 정상처리
    let body;
    if(loading) body = <p className="loading">불러오는 중...</p>;
    else if (error !== "") body = (
        <div className="error">
            <p>{error}</p>
            {/* 오류가 발생했을 때 다시 시도하기 위한 버튼 */}
            {/*  → 다시 파일을 요청(useEffect + fetch) */}
            {/*  → useEffect 가 다시 실행되도록 의존성 배열을 활용 */}
            <button type="button" onClick={() => setRetry(x => x + 1)}>다시 시도</button>
        </div>
    )
    else body = <NewsList articles={matched} onRead={notify} />;

    // -----------------------------------------------------------------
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

            {/* 파일의 로딩 상태에 따라 화면에 둘 중 표시 */}
            {/* <NewsList articles={matched} onRead={notify} /> */}
            {body}
        </>
    );
}

export default App;
