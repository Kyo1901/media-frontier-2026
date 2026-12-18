import {useState, useEffect, useReducer} from "react";

// 상황별 상태 3개의 초기 값
const initialState = { articles:[], loading:true, error:"" };

// 상황 별 상태 값들을 하나의 객체로 만들어서 반환하는 함수
function articlesReducer(state, action) {
    switch(action.type) {
        case "시작": return { articles:[],          loading: true,  error: "" };
        case "성공": return { articles:action.list, loading: false, error: "" };
        case "실패": return { articles:[],          loading: false, error: action.message};
        default: throw new Error(`모르는 상황입니다. type=${action.type}`);
    }
}

export function useArticles() {
    const [state, dispatch] = useReducer(articlesReducer, initialState);
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        async function load() {
            dispatch({type:"시작"});

            try {
                await new Promise((r) => setTimeout(r, 1000));
                const r = await fetch("/articles.json");
                if (!r.ok)
                    throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                const list = await r.json();
                dispatch({type:"성공", list});
            } catch (e) {
                dispatch({type:"실패", message:e.message});
            } 
        }
        load();
    }, [retry]);

    return {
        articles: state.articles,
        loading: state.loading,
        error: state.error,
        retry: () => setRetry((x) => x + 1)
    };
}