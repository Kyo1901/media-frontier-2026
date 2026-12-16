import { createContext, useContext } from "react";
import { useArticles } from "./useArticles";
import { useSearch } from "./useSearch";


const ArticleContext = createContext(null);

// 컨텍스트를 다루기 위한 제공자 컴포넌트
//  → ArticleList, NewsCard 와 ArticleDetail
export function ArticleProvider({ children }) {
    // 여러 컴포넌트들이 공유할 상태
    const { articles, loading, error, retry } = useArticles();
    const { search, onType, clear } = useSearch();
    const value = { articles, loading, error, retry, search, onType, clear };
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
    return useContext(ArticleContext);
}
