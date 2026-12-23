import { Link } from 'react-router';
import { useArticleContext } from './ArticleContext';
import Badge from './Badge';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";


function NewsCard({ id, title, section, reporter, published, views }) {
    // 각 뉴스 카드마다 즐겨찾기 상태를 관리하기 위해 
    // 컨텍스트에서 즐겨찾기 관련 속성을 반환
    const { readIds, toggleRead, favIds, toggleFav } = useArticleContext();
    const isRead = readIds.includes(id);
    // 해당 기사(id)의 즐겨찾기 여부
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

export default NewsCard;
