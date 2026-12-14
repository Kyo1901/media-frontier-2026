
function SearchForm({
    search,
    onType,
    section,
    onSection,
    sections,
    countOf,
    sort,
    onSort,
    popularOnly,
    onTogglePopular,
    onReset,
}) {

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <input
                type="text"
                value={search}
                onChange={onType}
                placeholder="제목 검색"
            />

            <select
                value={section}
                onChange={onSection}
            >
                <option value="">전체</option>
                {/* key 는 넣어줘야 식별이 가능하다. */}
                {/*  → 그래야 React 가 변화를 감지하고 리렌더링을 한다. */}
                {sections.map((s) => (
                    <option key={s} value={s}>
                        {s} ({countOf(s)})
                    </option>
                ))}
            </select>

            {/* 정렬(sort) 방식 */}
            <select value={sort} onChange={onSort}>
                <option value="최신">최신순</option>
                <option value="조회">조회순</option>
            </select>

            <button type="button" onClick={onTogglePopular}>
                {popularOnly ? "전체 보기" : "인기만 보기"}
            </button>

            <button type="button" onClick={onReset}>
                초기화
            </button>
        </form>
    );
}

export default SearchForm;