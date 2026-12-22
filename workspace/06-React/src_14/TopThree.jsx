import { Link } from "react-router";

function TopThree({ articles }) {
    const top = [...articles]
        .sort((a, b) => b.views - a.views) // 조회수 정렬
        .slice(0, 3); // 3개를 잘라낸다.(0 <= i < 3)

    return (
        <section className="top">
            <h2>많이 본 기사</h2>
            <ol>
                {top.map((a) => (
                    <li key={a.id}>
                        <Link to={`/기사/${a.id}`}>{a.title}</Link> ·{" "}
                        {a.views.toLocaleString()}
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default TopThree;
