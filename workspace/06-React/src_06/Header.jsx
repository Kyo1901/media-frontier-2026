function Header({readCount, visible, total, seconds}) {
    return (
        <header>
            <h1>뉴스 목록 / 읽음 {readCount} / ({visible} / {total}) / {seconds}초</h1>
        </header>
    );
}

export default Header;
