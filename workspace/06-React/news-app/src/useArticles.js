import {useState, useEffect, useReducer} from "react";

// 상황별 상태 3개의 초기 값
const initialState = { articles:[], loading:true, error:"" };

// 상황 별 상태 값들을 하나의 객체로 만들어서 반환하는 함수
function articlesReducer(state, action) {
    // state: 현재 상태 값들
    // action: 상황 + 데이터 = 어떤 상황에 특정 데이터가 들어온다.(저장된다.)

    // if(action.type === "시작") { return { ... } }
    // else if (action.type === "성공") { return { ... } }
    // else if (action.type === "실패") { return { ... } }
    // else { 처리할 수 없는 액션인 경우 }

    switch(action.type) {
        case "시작": return { articles:[],          loading: true,  error: "" };
        case "성공": return { articles:action.list, loading: false, error: "" };
        case "실패": return { articles:[],          loading: false, error: action.message};

        // 새로운 상황이 추가된 경우 새 case 문만 추가
        // case "추가": return { articles:[...state.list, action.newArticle],          loading: false, error: action.message};
        
        // default: return state;
        // → 지원하지 않는 상황이나 잘못된 상황이 들어온 경우
        //   강제로 오류를 발생
        // → console 에서 오류 확인
        //    → 원인과 발생 위치를 확인하고 잘못된 type 을 찾아 수정
        default: throw new Error(`모르는 상황입니다. type=${action.type}`);
    }
}

export function useArticles() {
    // 아래 상태 3개를 하나의 객체로 묶어서 관리
    // const [articles, setArticles] = useState([]);
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState("");

    // useReducer 훅을 통해 상황별 상태를 반환하는 함수와 초기 값을 전달
    const [state, dispatch] = useReducer(articlesReducer, initialState);
    const [retry, setRetry] = useState(0);

    // 파일을 받아오는 함수(기능)
    useEffect(() => {
        async function load() {
            // 시작할 때
            // setLoading(true);
            // setError("");
            dispatch({type:"시작"});

            try {
                await new Promise((r) => setTimeout(r, 1000));
                const r = await fetch("/articles.json");
                if (!r.ok)
                    throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                // 성공할 때
                // setArticles(await r.json());

                const list = await r.json();
                dispatch({type:"성공", list});
            } catch (e) {
                // 실패할 때
                // setError(e.message);

                // 이전에 성공적으로 기사들을 받아왔고
                // 새로 받기를 했을 때 오류가 나면 이전 기사들 정보를 가지고 있다.
                //  → 받은 파일은 없는데 기사를 가지고 있는 상태가 된다.
                //  → 기사 정보를 없애기 위해 빈 배열로 설정
                // setArticles([]);
                dispatch({type:"실패", message:e.message});
            } 

            // finally {
            //     // 성공 여부 상관 없이
            //     setLoading(false);
            // }
            // → Reducer 에서 성공과 실패 했을 때 loading 을 직접 처리하기 때문에
            //   finallay 가 필요가 없다.
        }
        load();
    }, [retry]);

    return {
        // 상태 3개만 Reducer 로 관리되기 때문에 상태 3개만 수정
        //  → 기존 상태 3개에서 state 하나로 받기 때문에 풀어서 전달
        articles: state.articles,
        loading: state.loading,
        error: state.error,
        retry: () => setRetry((x) => x + 1)
    };
}