import NewsCard from "./NewsCard.jsx"

function EmptyMessage() {
    return <p className="empty">기사가 없습니다.</p>
}

function NewsList({articles, onRead}) {
    if(articles.length === 0) return <EmptyMessage/>;
    return ( 
        <ul>
            {
                articles.map(a => <NewsCard key={a.id} {...a} onRead={onRead}/>)
            }
        </ul>
    );
}

export default NewsList;