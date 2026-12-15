import { useParams, useNavigate, Link } from "react-router";
import { useArticles } from "./useArticles";

function ArticleDetail() {
  // "/기사/:id" 에서 id 를 반환
  //  → const 변수의 식별자와 ":" 뒤의 식별자가 같아야한다.
  const { id } = useParams();

  // 코드(로직)을 통해 링크 이동을 하기 위한 기능
  const navigate = useNavigate();

  const { articles, loading, error } = useArticles();

  if(loading) return <p className="loading">불러오는 중...</p>;
  if(error !== "") return <p className="error">{error}</p>;

  // 로딩도 끝났고, 에러도 없으면 기사 정보를 탐색
  //  → 기사의 ID(a.id) 와 주소에서 가져온 ID 를 비교
  //  → 주소에서 가져온 ID 는 문자열이기 때문에 숫자로 변환
  const article = articles.find(a => a.id === Number(id));

  // 기사가 없는 경우(번호가 잘못된 경우, 없는 번호인 경우)
  if(!article) return <p className="Empty">그런 기사가 없습니다.</p>;

  // 기사가 있는 경우
  return (
      // 기사 정보를 묶어서 표시하는 영역
      <article>
          <h2>{article.title}</h2>
          <p className="meta">
            {article.section} /
            {article.reporter} /
            {article.published} / 
            {article.views.toLocaleString()}회
          </p>
          <button type="button" onClick={() => navigate(-1)}>뒤로</button>
          <Link to="/">목록으로</Link>
      </article>
  );
}

export default ArticleDetail;
