// import {useState, useEffect} from 'react'
import { useOnlineStatus } from './useOnlineStatus';

function ScrapButton() {
    // const [isOnline, setIsOnline] = useState(true);
    // useEffect(() => { /* online 과 offline 감지 + 정리 */ }, []);
    const isOnline = useOnlineStatus();
    return <button type="button">{isOnline? "스크랩": "연결 대기중"}</button>
}
export default ScrapButton;