import Header from "./Header.jsx";
import NewsCard from "./NewsCard.jsx";

function App() {
    const article1 = {
        title: "여야 예산안 놓고 공방",
        reporter: "조채원",
        views: 3562,
        section: "정치",
        published: "2026-04-01 10:30",
    };
    const article2 = {
        title: "반도체 정책 발표에 촉각",
        reporter: "장지민",
        views: 5159,
        section: "경제",
        published: "2026-04-01 22:40",
    };
    const article3 = {
        title: "K리그 결승 진출",
        reporter: "김예은",
        views: 847,
        section: "스포츠",
        published: "2026-04-02 12:06",
    };
    return (
        <>
            <Header />
            <ul>
                <NewsCard {...article1} />
                <NewsCard {...article2} />
                <NewsCard {...article3} />
            </ul>
        </>
    );
}

export default App;
