import {useState, useEffect} from "react";

export function useArticles() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // 파일을 받아오는 함수(기능)
    useEffect(() => {
        async function load() {
            // 시작할 때
            setLoading(true);
            setError("");
            try {
                await new Promise((r) => setTimeout(r, 1000));
                const r = await fetch("/articles.json");
                if (!r.ok)
                    throw new Error(`서버가 ${r.status} 를 돌려줬습니다.`);
                // 성공할 때
                setArticles(await r.json());
            } catch (e) {
                // 실패할 때
                setError(e.message);

                // 이전에 성공적으로 기사들을 받아왔고
                // 새로 받기를 했을 때 오류가 나면 이전 기사들 정보를 가지고 있다.
                //  → 받은 파일은 없는데 기사를 가지고 있는 상태가 된다.
                //  → 기사 정보를 없애기 위해 빈 배열로 설정
                setArticles([]);
            } finally {
                // 성공 여부 상관 없이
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