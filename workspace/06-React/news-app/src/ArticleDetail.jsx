/* ============================================================
   10일차 새 파일 — ArticleDetail.jsx (상세 화면)
   실습 ① 에서는 이대로 둡니다 — 「상세 화면입니다」가 뜨면 라우터가 된 것입니다
   실습 ② [5] useParams 로 진짜 기사 (19 · 20 · 21번)
              맨 위에 import 두 줄 — useParams 는 19번, useArticles 는 named import:
              import { useArticles } from './useArticles.js';
          [6] 뒤로 · 목록으로 (24번)
              return <h2> 를 하나로 감쌉니다 — return ( <article> 제목 · 단추 · 링크 </article> );
          [8] 섹션 · 기자 · 발행 · 조회수 — 코드는 슬라이드에 없습니다
   ============================================================ */

function ArticleDetail() {
  return <p>상세 화면입니다</p>;
}

export default ArticleDetail;
