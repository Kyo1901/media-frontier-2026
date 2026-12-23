import {memo} from "react";
import { Link } from 'react-router';
import { useArticleContext } from './ArticleContext';
import Badge from './Badge';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

// 카드 랜더링 수
let cardRenders = 0;

function NewsCard({ id, title, section, reporter, published, views }) {
    cardRenders++;
    console.log("카드: " + cardRenders);

    const { readIds, toggleRead, favIds, toggleFav } = useArticleContext();
    const isRead = readIds.includes(id);
    const isFav = favIds.includes(id);

    let label;
    if (views > 10000) label = "화제";
    else if (views > 3000) label = "인기";
    else label = "보통";
    return (
        <Card component="li" variant='elevation' className={isRead ? "card read" : "card"}>
            <CardContent>
                {/* <li className={isRead ? "card read" : "card"}> */}
                <Badge section={section} />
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
                <button className="btn" onClick={() => toggleRead(id)}>
                    {isRead ? "읽음" : "안읽음"}
                </button>
                <button className="btn" onClick={() => toggleFav(id)}>
                    {isFav ? "즐겨찾기 취소" : "즐겨찾기"}
                </button>

                {/* </li> */}
            </CardContent>
        </Card>
    );
}

// memo: 전달된 props 가 이전과 동일한 값이면 다시 그리지 않고 넘긴다.
//  → Context 내의 값이 바뀌고 새로 그려질 때는 넘기지 못한다. = 다시 그린다.
//  → 카드 하나의 읽음 상태를 바꾸면 Context 내의 목록이 바뀌고
//    이것을 상위 컴포넌트에서 감지하고 다시 모두 그린다.
// → 값이나 함수의 변화 감지를 다루는 useMemo, useCallback 을 통해 다룰 수 있다.
//      const value = useMemo(() => ({articles, readIds}), {articles, readIds})
export default memo(NewsCard);
