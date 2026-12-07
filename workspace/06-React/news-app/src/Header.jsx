function Header({readCount, visible, total}) {
    return (
        <header>
            <h1>뉴스 목록 / 읽음 {readCount} / ({visible} / {total})</h1>
        </header>
    );
}

export default Header;
