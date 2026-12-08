/* 실습 ① [1] 에서 옮겨 적을 기사 여섯 개입니다 —
   크롤링·JS 에서 계속 쓴 1·2·3·6·7·8번 기사이고 조회수도 실제 값입니다.

   🔴 인기(3,000 초과)가 넷, 보통이 둘입니다. 실습 ② 「인기만 보기」가
      실제로 «거르는지» 보려면 둘 다 있어야 합니다. */

export const articles = [
  { id: 1, section: "정치",   title: "여야 예산안 놓고 공방",        reporter: "조채원", published: "2026-04-01 10:30", views: 3562 },
  { id: 2, section: "경제",   title: "반도체 정책 발표에 업계 촉각",  reporter: "장지민", published: "2026-04-01 22:40", views: 5159 },
  { id: 3, section: "문화",   title: "미술관 전시 개막",            reporter: "강도현", published: "2026-04-01 22:55", views: 12217 },
  { id: 6, section: "스포츠", title: "국가대표 감독 교체",           reporter: "오수빈", published: "2026-04-02 12:29", views: 10873 },
  { id: 7, section: "스포츠", title: "K리그 결승 진출",             reporter: "김예은", published: "2026-04-02 14:06", views: 847 },
  { id: 8, section: "사회",   title: "의료 관련 신고 급증",          reporter: "김예은", published: "2026-04-02 16:02", views: 1109 },
];
