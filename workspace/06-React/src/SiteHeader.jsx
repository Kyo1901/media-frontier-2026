import { Link, useSearchParams } from "react-router";

const SECTIONS = ["정치", "경제", "문화", "스포츠", "사회"];
function SiteHeader() {
    const [searchParams] = useSearchParams();
    const section = searchParams.get("section") ?? "";

    return (
        <nav>
            {/* section 이 "" 이면 전체 섹션이기 때문에 on 을 활성화 */}
            <Link to="/" className={section === "" ? "btn on" : "btn"}>
                전체
            </Link>
            {SECTIONS.map((s) => (
                /* section 이 s 이면 활성화된 섹션이기 때문에 on 설정 */
                <Link key={s} to={`/?section=${s}`} className={section === s ? "btn on" : "btn"} >
                    {s}
                </Link>
            ))}
        </nav>
    );
}

export default SiteHeader;