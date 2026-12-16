import {useState} from 'react';
import { Link } from 'react-router';
import { useArticleContext } from './ArticleContext';

function NewsCard({ id, title, section, reporter, published, views }) {
    // 상태 변수가 아닌 컨텍스트에서 관리하는 상태 변수를 이용
    // const [isRead, setIsRead] = useState(false);

    // 컨텍스트에서 읽혀진 기사들을 가져온다.
    const { readIds, toggleRead } = useArticleContext();
    // 읽혀진 기사 목록에서 현재 기사의 읽힘 여부를 검사
    const isRead = readIds.includes(id);

    // 더 이상 사용하지 않는 함수
    function markRead() {
        onRead(isRead ? -1 : 1);
        setIsRead(!isRead);
    }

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
            {/* toggleRead 통해 현재 기사의 읽힘 상태를 반대로 변화 */}
            <button onClick={() => toggleRead(id)}>{isRead ? "읽음" : "안읽음"}</button>
        </li>
    );
}

export default NewsCard;
