import { Link } from "react-router";

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function SiteHeader() {
    return (
        <nav>
            <Link to="/" className="btn">전체</Link>
            {SECTIONS.map(s => <Link key={s} to={`/?section=${s}`} className="btn">{s}</Link>)}
        </nav>
    );
}

export default SiteHeader;