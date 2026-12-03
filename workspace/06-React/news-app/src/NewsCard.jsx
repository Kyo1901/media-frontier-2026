function NewsCard() {
    const section = "정치";
    const views = 3562;
    const reporter = "조채원";

    return (
        <li className="card">
            <span className="badge">{section}</span>
            <span className="hot">{views > 3000 ? "인기" : "보통"}</span>
            <a href="article.html">여야 예산안 놓고 공방</a>
            <dl>
                <dt>기자</dt><dd>{reporter}</dd>
                <dt>발행</dt><dd>2026-04-01 10:30</dd>
                <dt>조회</dt><dd>{views.toLocaleString()}</dd>
            </dl>
        </li>
    );
}

export default NewsCard;
