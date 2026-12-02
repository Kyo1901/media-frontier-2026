// 뉴스 카드 컴포넌트
function NewsCard() {
    return (
        <li className="card">
            <span className="badge">정치</span>
            <a href="article1.html">여야 예산안 놓고 공방</a>
            <dl>
                <dt>기자</dt>
                <dd>조채원</dd>
                <dt>발행</dt>
                <dd>2026-04-01 10:30</dd>
                <dt>조회</dt>
                <dd>3,357</dd>
            </dl>
        </li>
    );
}

export default NewsCard;
