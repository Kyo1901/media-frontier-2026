import NewsCard from "./NewsCard.jsx"

// 해당 파일에서만 사용하는 컴포넌트이기 때문에
// 별도의 파일을 만들지 않는다.
function EmptyMessage() {
    return <p className="empty">기사가 없습니다.</p>
}

/**
 * 
 * @param {articles} 화면에 표시할 기사 목록
 */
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