import { useState } from "react";

function SearchForm({
    search,
    onType,
    onTypeEnd,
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
        <form className="search" onSubmit={(e) => e.preventDefault()}>
            <input
                type="text"
                value={search}
                onChange={onType}
                onCompositionEnd={onTypeEnd}
                placeholder="제목 검색"
            />

            <select
                value={section}
                onChange={onSection}
            >
                <option value="">전체</option>
                {sections.map((s) => (
                    <option key={s} value={s}>
                        {s} ({countOf(s)})
                    </option>
                ))}
            </select>

            <select value={sort} onChange={onSort}>
                <option value="최신">최신순</option>
                <option value="조회">조회순</option>
            </select>

            <button type="button" className="btn" onClick={onTogglePopular}>
                {popularOnly ? "전체 보기" : "인기만 보기"}
            </button>

            <button type="button" className="btn" onClick={onReset}>
                초기화
            </button>
        </form>
    );
}

export default SearchForm;