import {useState, useEffect} from 'react'
function ScrapButton() {
    const [isOnline, setIsOnline] = useState(true);
    useEffect(() => { /* online 과 offline 감지 + 정리 */ }, []);
    return <button type="button">{isOnline? "스크랩": "연결 대기중"}</button>
}
export default ScrapButton;