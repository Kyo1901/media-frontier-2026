// App 에서 보여지던 화면을 ArticleList 컴포넌트로 분리
// → App 에서는 URL 경로에 따른 화면이 보여지도록 라우터 역할

import {BrowserRouter, Routes, Route} from 'react-router'
import ArticleList from './ArticleList';
import ArticleDetail from './ArticleDetail';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* 메인 페이지 */}
                <Route path="/" element={<ArticleList/>}/>

                {/* 기사 상세 페이지 */}
                {/*  ":id" = 상페 페이지에 표시할 기사 번호 */}
                {/*    → 기사 번호는 사용자가 클릭한 뉴스의 번호이기 때문에 */}
                {/*      동적 라우팅으로 처리를 해야한다. */}
                <Route path="/기사/:id" element={<ArticleDetail/>}/>
            </Routes>
        </BrowserRouter>
    );  
}

export default App;