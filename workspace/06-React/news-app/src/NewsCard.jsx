// <NewsCard article={article} /> 로 전달받은 경우
//  → props.article 로 전달
// function NewsCard({ article })

// <NewsCard {...article} /> → <NewsCard title="~" reporter="~" views=~ />
// → props.title, props.reporter, props.views
function NewsCard({ title, reporter, views }) {
    // const reporter = "조채원";
    // const views = 3562;

    // 구조 분해
    //  - 다수의 값을 가진 배열이나 객체의 요소를
    //    각 변수에 저장하기 위한 수단
    // console.log(props);
    // const { reporter, views } = props;

    const section = "정치";
    return (
        <li className="card">
            <span className="badge">{section}</span>
            <span className="hot">{views > 3000 ? "인기" : "보통"}</span>
            <a href="article.html">{title}</a>
            <dl>
                <dt>기자</dt>
                <dd>{reporter}</dd>
                <dt>발행</dt>
                <dd>2026-04-01 10:30</dd>
                <dt>조회</dt>
                <dd>{views ? views.toLocaleString() : " - "}</dd>
            </dl>
        </li>
    );
}

export default NewsCard;
