import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import NewsCard from "./NewsCard";

// App 컴포넌트
//  - 컴포넌트는 첫 문자부터 대문자로 작성
//     ex) Navigation, NewCard, ...
//  - 상태 관리하는 JSX 와 컴포넌트 JSX를 구분하기 쉬워진다.
//  - #root 에 그려지는 맨 처음 실행되는 컴포넌트로
//    루트 컴포넌트로 불리기도 한다.
function App() {
    // return 통해서 화면을 그릴 HTML 형식의 코드를 반환.
    //  - 단, 복잡한 구조이거나, 두 줄 이상인 경우 반드시 소괄호를 작성
    //  - 영역을 반환할 때는 무조건 하나의 영역으로 만들어서 반환이 되어야한다.
    //     컴포넌트 = 하나의 영역 = UI, 위젯

    /*
    h1 과 p 가 각각 분리된 상태로 반환되려하기 때문에 오류가 발생
    return (
      <h1>뉴스 기사 목록</h1>
      <p>아직 개발중입니다.</p>
    );
    */

    const sectionTitle = "사회";
    const url = "article1.html";

    return (
        /*
        div 태그로 하나의 영역을 반환
        <div>
            <h1>뉴스 기사 목록</h1>
            <p>아직 개발중입니다.</p>
        </div>
        */

        // 태그 이름을 생략하여 하나의 영역을 반환
        //  → 빈 태그는 그려질 때 사라진다.
        //  → 화면에서는 깊이가 증가하지 않는다.
        //  → HTML 속성, 크기, 간격, 배경 등 설정이 불가능
        /*
        <>
            <h1>뉴스 기사 목록</h1>
            <p>아직 개발중입니다.</p>
        </>
        */

        // JSX 에서는 끝태그가 없는 기존 태그들(br, hr, img, input, ...)을 작성할 때
        // 태그이름 뒤에 '/' 가 있어야한다.
        //  → <br/>, <img/>, <input/>
        // JavaScript 와 HTML 을 동시에 작성하기 때문에 식별자에서 충돌이 발생할 수 있다.
        //  → class 는 JavaScript 에서도 사용되는 키워드이기 때문에
        //    class 속성을 설정하려면 className 속성을 사용
        //  → JSX 에서는 속성명을 JavaScript 식별자 방식(= 카멜케이싱)으로 작성
        //     → tabIndex, autoPlay, className, ...
        //  → 단, data- 와 aria- 로 시작하는 속성은 하이픈(-)을 포함한 속성으로 지정이 가능
        /*
        <>
            <h1 className="card">뉴스 기사 목록</h1>
            <p>
                아직 개발 중입니다.
                <br />
                나중에 뉴스 카드가 표시될 예정입니다.
            </p>
        </>
        */

        // HTML 내부에서 중괄호를 이용할 경우 JavaScript 코드를 삽입
        //  → 변수 식별자 또는 연산식을 작성
        //  → 속성 값으로 삽입할 때는 따옴표 없이 중괄호만 작성
        //     - 따옴표는 문자 그대로 설정이 되어버린다.
        //     - href="{url}"  → 잘못된 방식
        //     - href={url}    → 올바른 방식
        // 주석
        //  - HTML 영역 외부는 JavaScript 코드를 작성하는 곳이기 때문에
        //    // 또는 /*....*/ 모두 가능
        //  - HTML 영역 내부에는 // 와 <!-- .... --> 은 사용할 수 없다.
        //  → 중괄호와 /* ... */ 을 통해 작성하는 방법뿐이다.
        //     = 중괄호를 열고 JS 여러 줄 주석으로 작성
        /*
        <>
            <h1>뉴스 기사 목록</h1>
            <h2>{sectionTitle}</h2>
            <h2>{100 + 200}</h2>
            <h2>{true}</h2>
            <h2>{[1, 2, 3, 4]}</h2>
            <a href={url}>여야 예산안 놓고 공방</a>
        </>
        */

        /*
        우리가 완성해야할 HTML 구조
         → .card 는 여러 장 만들어야하고
           상태(상황)에 따라 값이 바뀐다.
        <>
            <h1>뉴스 목록</h1>
            <ul>
                <li className="card">
                    <span className="badge">정치</span>
                    <a href="article1.html">여야 예산안 놓고 공방</a>
                    <dl>
                        <dt>기자</dt>
                        <dd>조채원</dd>
                        <dt>발행</dt>
                        <dd>2026-04-01 10:30</dd>
                        <dt>조회</dt>
                        <dd>3,357</dd>
                    </dl>
                </li>
            </ul>
        </>
        */

        // NewsCard.jsx 를 임포트하고 컴포넌트를 사용하여 화면에 그린다.
        //  → 구조가 반복되는 경우 = 카드, 뱃지, ... 
        //  → 영역의 이름이 붙여질 수 있는 경우 = 검색창, 목록, ...
        //  → 상태 또는 상황에 따라 내용 또는 구조가 바뀌는 경우
        <>
            <h1>뉴스 목록</h1>
            <ul>
                <NewsCard />
            </ul>
        </>
    );
}

// 컴포넌트 = 하나의 영역 = 하나의 UI 또는 위젯
//  → 컴포넌트를 반환하는 함수의 이름은 대문자로 시작
//  → HTML 코드 내에서 태그 형식으로 작성
//  → 컴포넌트는 하나의 파일로 작성하는 것을 권장
//     → src/NewsCard.jsx
/*
function NewsCard() {
    return (
        <li className="card">
            <span className="badge">정치</span>
            <a href="article1.html">여야 예산안 놓고 공방</a>
            <dl>
                <dt>기자</dt>
                <dd>조채원</dd>
                <dt>발행</dt>
                <dd>2026-04-01 10:30</dd>
                <dt>조회</dt>
                <dd>3,357</dd>
            </dl>
        </li>
    );
}
*/

export default App;
