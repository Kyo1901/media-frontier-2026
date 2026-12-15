import {useState} from 'react';
import { Link } from 'react-router';

// 기사 정보를 받을 때 기존에 받던 것에서 기사 번호인 id 를 추가로 받아야한다.
// → 기사 번호를 통해 상세 페이지에 표시할 수 있다.
function NewsCard({ id, title, section, reporter, published, views, onRead }) {
    const [isRead, setIsRead] = useState(false);
    function markRead() {
        onRead(isRead ? -1 : 1);
        setIsRead(!isRead);
    }

    let label;
    if (views > 10000) label = "화제";
    else if(views > 3000) label = "인기";
    else label = "보통";
    
    return (
        <li className={isRead ? "card read" : "card"}>
            <span className="badge">{section}</span>
            <span className="hot">{label}</span>

            {/* <a href="article.html">{title}</a> */}
            {/* a 태그 대신에 사용할 Link 컴포넌트 */}
            {/*  → href 속성이 아닌 to 속성 */}
            <Link to={`/기사/${id}`}>{title}</Link>

            <dl>
                <dt>기자</dt>
                <dd>{reporter}</dd>
                <dt>발행</dt>
                <dd>{published}</dd>
                <dt>조회</dt>
                <dd>{views ? views.toLocaleString() : " - "}</dd>
            </dl>
            <button onClick={markRead}>{isRead ? "읽음" : "안읽음"}</button>
        </li>
    );
}

export default NewsCard;
