import {useState, useEffect} from "react";

export function useArticles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);
    
    useEffect(() => {
        async function load() {
            setLoading(true);
            setError("");
            try {
                await new Promise((r) => setTimeout(r, 1000));
                const r = await fetch("/articles.json");
                if (!r.ok)
                    throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                setArticles(await r.json());
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [retry]);

    return {
        articles,
        loading,
        error,
        retry: () => setRetry((x) => x + 1)
    };
}