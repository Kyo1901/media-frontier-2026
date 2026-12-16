import {BrowserRouter, Routes, Route} from 'react-router'
import ArticleList from './ArticleList';
import ArticleDetail from './ArticleDetail';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<ArticleList />} />
                <Route path="/기사/:id" element={<ArticleDetail />} />
                <Route
                    path="*"
                    element={<p className="empty">없는 주소입니다.</p>}
                />
            </Routes>
        </BrowserRouter>
    );  
}

export default App;