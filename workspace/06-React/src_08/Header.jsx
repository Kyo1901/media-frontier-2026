function Header({readCount, visible, total, seconds, loading}) {
    const count = loading ? "..." : `(${visible} / ${total})`;
    return (
        <header>
            <h1>뉴스 목록 / 읽음 {readCount} / {count} / {seconds}초</h1>
        </header>
    );
}

export default Header;
