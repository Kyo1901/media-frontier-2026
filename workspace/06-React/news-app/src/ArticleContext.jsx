import { createContext, useContext, useState } from "react";
import { useArticles } from "./useArticles";

// 검색을 주소로 빼기 위해서 Context 에서 제외
// import { useSearch } from "./useSearch";

const ArticleContext = createContext(null);
export function ArticleProvider({ children }) {
    const { articles, loading, error, retry } = useArticles();
    const [readIds, setReadIds] = useState([]);
    
    // const { search, onType, clear } = useSearch("");

    const toggleRead = (id) => 
        setReadIds(ids => ids.includes(id) 
                            ?  ids.filter(x => x !== id) 
                            :  [...ids, id]);

    // const value = { articles, loading, error, retry, search, onType, clear, readIds, toggleRead };
    const value = { articles, loading, error, retry, readIds, toggleRead };

    return (
        <ArticleContext.Provider value={value}>
            {children}
        </ArticleContext.Provider>
    );
}

export function useArticleContext() {
    const value = useContext(ArticleContext);
    if (value === null) throw Error("Context 는 Provider 안에서만 사용할수 있습니다.");
    return  value;
}
