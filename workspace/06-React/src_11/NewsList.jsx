import NewsCard from "./NewsCard.jsx"

function EmptyMessage() {
    return <p className="empty">기사가 없습니다.</p>
}

// 상위 컴포넌트인 ArticleList 에서 onRead 를 전달하지 않기 때문에
// 해당 컴포넌트에서도 받지도 전달하지도 않아도 된다.
//  → 더 이상 onRead 전달책이 아니다.
function NewsList({articles}) {
    if(articles.length === 0) return <EmptyMessage/>;
    return ( 
        <ul>
            {
                articles.map(a => <NewsCard key={a.id} {...a}/>)
            }
        </ul>
    );
}

export default NewsList;