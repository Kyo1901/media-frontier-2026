import { createContext, useContext, useState } from "react";
import { useArticles } from "./useArticles";

const ArticleContext = createContext(null);
export function ArticleProvider({ children }) {
    const { articles, loading, error, retry } = useArticles();
    const [readIds, setReadIds] = useState([]);
    const toggleRead = (id) => 
        setReadIds(ids => ids.includes(id) 
                            ?  ids.filter(x => x !== id) 
                            :  [...ids, id]);

    // 기사들의 즐겨찾기 여부 관련 상태와 토글 기능 
    const [favIds, setFavIds] = useState([]);
    const toggleFav = (id) =>
        setFavIds(ids =>
            ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
        );
    
    // 외부에서 즐겨찾기 기능이 수행될 수 있도록 value 에 포함
    const value = { articles, loading, error, retry, readIds, toggleRead, favIds, toggleFav };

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
