import {useState} from 'react';

function NewsCard({ title, section, reporter, published, views, onRead }) {
    // 해당 뉴스 카드의 읽음 여부
    //  - 기본 상태 = 안읽음
    const [isRead, setIsRead] = useState(false);


    return (
        <li className="card">
            <span className="badge">{section}</span>
            <span className="hot">{views > 3000 ? "인기" : "보통"}</span>
            <a href="article.html">{title}</a>
            <dl>
                <dt>기자</dt>
                <dd>{reporter}</dd>
                <dt>발행</dt>
                <dd>{published}</dd>
                <dt>조회</dt>
                <dd>{views ? views.toLocaleString() : " - "}</dd>
            </dl>
            <button onClick={onRead}>{isRead?"읽음":"안읽음"}</button>
        </li>
    );
}

export default NewsCard;
