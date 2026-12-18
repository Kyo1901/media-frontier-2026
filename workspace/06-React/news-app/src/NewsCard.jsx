import { Link } from 'react-router';
import { useArticleContext } from './ArticleContext';

function NewsCard({ id, title, section, reporter, published, views }) {
    const { readIds, toggleRead } = useArticleContext();
    const isRead = readIds.includes(id);

    let label;
    if (views > 10000) label = "화제";
    else if (views > 3000) label = "인기";
    else label = "보통";

    return (
        
        <li className={isRead ? "card read" : "card"}>
            <span className="badge">{section}</span>
            <span className="hot">{label}</span>
            <Link to={`/기사/${id}`}>{title}</Link>

            <dl>
                <dt>기자</dt>
                <dd>{reporter}</dd>
                <dt>발행</dt>
                <dd>{published}</dd>
                <dt>조회</dt>
                <dd>{views ? views.toLocaleString() : " - "}</dd>
            </dl>
            
            <button className="btn" onClick={() => toggleRead(id)}>{isRead ? "읽음" : "안읽음"}</button>
        </li>
    );
}

export default NewsCard;
