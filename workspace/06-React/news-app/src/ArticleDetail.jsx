import { useParams, useNavigate, Link } from "react-router";
import { useArticleContext } from "./ArticleContext";

function ArticleDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { articles, loading, error } = useArticleContext();

  if(loading) return <p className="loading">불러오는 중...</p>;
  if(error !== "") return <p className="error">{error}</p>;

  const article = articles.find(a => a.id === Number(id));

  if(!article) return <p className="Empty">그런 기사가 없습니다.</p>;

  return (
      <article>
          <h2>{article.title}</h2>
          <p className="meta">
              {article.section} /{article.reporter} /{article.published} /
              {article.views.toLocaleString()}회
          </p>
          <button type="button" className="btn" onClick={() => navigate(-1)}>
              뒤로
          </button>
          <Link to="/">목록으로</Link>
      </article>
  );
}

export default ArticleDetail;
