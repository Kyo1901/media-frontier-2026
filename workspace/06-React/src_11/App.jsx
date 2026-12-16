import {BrowserRouter, Routes, Route} from 'react-router'
import ArticleList from './ArticleList';
import ArticleDetail from './ArticleDetail';
import { ArticleProvider } from './ArticleContext';

// function Test() {
//     try {
//         useArticleContext();
//         console.log("정상처리");
//     } catch(e) {
//         console.log(e.message);
//     }
//     return null;
// }

function App() {
    return (
        <ArticleProvider>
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
        </ArticleProvider>
    );  
}

export default App;