import {useState} from 'react';

function NewsCard({ title, section, reporter, published, views, onRead }) {
    // 해당 뉴스 카드의 읽음 여부
    //  - 기본 상태 = 안읽음
    const [isRead, setIsRead] = useState(false);
    
    // 읽음/안읽음 버튼을 누르면 활성화/비활성화
    //  활성화인 경우 카운트 + 1, isRead 를 True
    //  비활성화인 경우 카운트 - 1, isRead 를 False
    function markRead() {
        // 기존에 활성화 상태였던 경우 -1
        // 비활성화 상태였던 경우 1
        onRead(isRead ? -1 : 1);
        setIsRead(!isRead);
    }

    // 조건이 길어지거나, 세 분기 이상인 경우 따로 조건문을 이용
    // let label = views > 10000 ? "화제" : views > 3000 ? "인기" : "보통";

    let label;
    if (views > 10000) label = "화제";
    else if(views > 3000) label = "인기";
    else label = "보통";
    
    return (
        <li className={isRead ? "card read" : "card"}>
            <span className="badge">{section}</span>
            <span className="hot">{label}</span>
            <a href="article.html">{title}</a>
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
