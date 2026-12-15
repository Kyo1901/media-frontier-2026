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
                <Route path="/" element={<ArticleList />} />

                {/* 기사 상세 페이지 */}
                {/*  ":id" = 상페 페이지에 표시할 기사 번호 */}
                {/*    → 기사 번호는 사용자가 클릭한 뉴스의 번호이기 때문에 */}
                {/*      동적 라우팅으로 처리를 해야한다. */}
                <Route path="/기사/:id" element={<ArticleDetail />} />

                {/* 다른 Route 에 포함되지 않는 주소인 경우에는 빈 화면이기 때문에 */}
                {/* 사용자에게 "잘못된 주소임"을 알리기 위해 path="*" 인 라우트를 추가 */}
                {/*  → path="*" 는 모든 주소를 받는 와일드 문자이다. */}
                {/*    따라서 우리가 명시한 주소 외의 모든 경로를 처리하기 위한 수단으로 사용 */}
                <Route
                    path="*"
                    element={<p className="empty">없는 주소입니다.</p>}
                />
            </Routes>
        </BrowserRouter>
    );  
}

export default App;