import { createContext, useContext, useState } from "react";
import { useArticles } from "./useArticles";
import { useSearch } from "./useSearch";


const ArticleContext = createContext(null);

// 컨텍스트를 다루기 위한 제공자 컴포넌트
//  → ArticleList, NewsCard 와 ArticleDetail
export function ArticleProvider({ children }) {
    // 여러 컴포넌트들이 공유할 상태
    const { articles, loading, error, retry } = useArticles();
    const { search, onType, clear } = useSearch("");

    // 기사들의 읽음 상태를 저장하기 위한 배열
    const [readIds, setReadIds] = useState([]);

    // 읽음 상태가 바뀔 때 배열에 추가 및 제거하기 위한 토글 기능
    // const toggleRead = (/* 읽음 버튼이 눌려진 기사 ID */) => 
    //     setReadIds(/* 추가 또는 제거된 배열 */)

    // const toggleRead = (id) => 
    //     setReadIds(ids => ids.includes(id) ?  /* 포함이면 제거*/ : /* 미포함이면 추가*/);

    const toggleRead = (id) => 
        setReadIds(ids => ids.includes(id) 
                            ?  ids.filter(x => x !== id) 
                            :  [...ids, id]);

    const value = { articles, loading, error, retry, search, onType, clear, readIds, toggleRead };

    return (
        // React 18 이전에는 ".Provider" 를 붙여야한다.
        // React 19 이후에는 ".Provider" 를 생략할 수 있다.
        <ArticleContext.Provider value={value}>
            {children}
        </ArticleContext.Provider>
    );
}

// 컨텍스트를 반환하는 훅
export function useArticleContext() {
    const value = useContext(ArticleContext);
    // 제공자(Provider) 내부에 작성된 것이 아닌 외부에 작성하여 호출한 경우
    // 예외를 강제로 발생시켜 사용자에게 알린다.
    if (value === null) throw Error("Context 는 Provider 안에서만 사용할수 있습니다.");
    return  value;
}
