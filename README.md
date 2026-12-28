# 미디어 프론티어 2026 — 수업 중 작성한 코드

[미디어 프론티어] 데이터 분석을 통한 고객경험 설계과정에서 **수업 시간에 강사가 함께 친 코드**를 모아 둔 저장소입니다.

- 📘 강의 자료(슬라이드 · 실습 파일 · 가이드): https://kyo1901.github.io/media-frontier-lecture/
- 💻 수업 중 작성한 코드: 이 저장소

> 강의 자료의 실습 파일(`practice.py` 등)은 **문제**이고, 여기 있는 것은 **수업 시간에 같이 쳐 본 코드**입니다.
> 실습 정답과 다를 수 있습니다 — 설명하면서 고치거나 일부러 틀려 본 코드도 들어 있습니다.

## 폴더 구조

```
workspace/
  01-DB/          MySQL — dayNN/ 아래에 그날 친 SQL
  02-HTML_CSS/    HTML · CSS — dayNN/ 아래에 그날 만든 파일
  03-Crawling/    Python 크롤링 — dayNN/
  (04)            의도적으로 비워 둔 번호
  05-JS/          JavaScript — dayNN/ 과 최종실습/
  06-React/       React (Vite) — news-app/ · style-lab/ 과 일차별 스냅샷 src_NN/
data/
  articles.sql    실습 데이터 (기사 500건)
  reporters.sql   실습 데이터 (기자)
```

## 받는 법

처음 한 번:

```
git clone https://github.com/Kyo1901/media-frontier-2026.git
```

그다음부터는 매일:

```
git pull
```

Git 이 어렵다면 초록색 **Code → Download ZIP** 으로 받아도 됩니다.

## 실행 방법

| 과목 | 어떻게 |
| --- | --- |
| DB | MySQL Workbench 에서 `data/articles.sql` 을 먼저 실행한 뒤 각 날짜의 `.sql` |
| HTML/CSS | `.html` 파일을 브라우저로 열기 (VS Code 의 Live Server 권장) |
| 크롤링 | VS Code 에서 인터프리터를 `anaconda3` 로 고르고 오른쪽 위 ▶ 실행 · 연습 사이트를 띄운 상태여야 합니다 |
| JavaScript | `.html` 파일을 브라우저로 열기 (Live Server 권장) |
| React | `workspace/06-React/news-app` 에서 `npm install` 후 `npm run dev` · `src_NN` 은 그날의 `src` 스냅샷이라 단독 실행용이 아닙니다 |

## 주의

- **크롤링 연습 사이트는 이 저장소에 없습니다.** 수업에서 강사 PC 에 띄운 주소를 쓰세요.
- 크롤링으로 모은 데이터는 **수업 안에서만** 씁니다. 다른 곳에 올리지 마세요.
- 내 PC 에서 고쳐 본 파일은 `git pull` 할 때 충돌이 날 수 있습니다 —
  내 코드는 **다른 폴더에 복사해 두고** 이 저장소는 받기만 하세요.

## 폴더 번호 안내

`04` 번은 **의도적으로 비워 둔 번호**입니다. 누락이 아닙니다.

## React 폴더 안내

- `news-app/` — 실제로 실행되는 Vite 프로젝트(현재 진행본)입니다.
- `src_01` ~ `src_16` — 일차별로 `src/` 를 따로 떠 둔 스냅샷입니다. 그날 어디까지 만들었는지 비교하는 용도입니다.
- `lecture_demo/` — 수업 중 시연용 예제(8일차 커스텀 훅 등), `lecture_revise/` — 복습용 예제입니다.
- `style-lab/` — MUI · Tailwind 스타일링 실습용 별도 Vite 프로젝트입니다. 실행은 `news-app` 과 같이 `npm install` 후 `npm run dev` 입니다.
- 10일차부터 `react-router` 를 씁니다. `news-app` 을 처음 받았거나 `git pull` 뒤 에러가 나면 `npm install` 을 다시 실행하세요.

## 진행 현황

기간은 2026-10-19 확정 일정 기준입니다. (총 74일 · 284시간, 2026-10-19 ~ 2027-02-05)

| 과목 | 기간 | 상태 |
| --- | --- | --- |
| DB (MySQL) | 10/19 ~ 10/29 | ✅ 완료 |
| HTML/CSS | 11/02 ~ 11/09 | ✅ 완료 |
| 크롤링 (Python) | 11/10 ~ 11/13 | ✅ 완료 |
| 미니프로젝트 | 11/16 ~ 11/18 | ✅ 완료 |
| JavaScript | 11/19 ~ 12/01 | ✅ 완료 (day01 ~ 09, 최종실습) |
| React | 12/02 ~ 12/23 | ✅ 완료 (16일차까지) |
| Node | 12/28 ~ 01/14 | 예정 |
| 프로젝트 지도 | 01/15 ~ 02/05 | 예정 |
