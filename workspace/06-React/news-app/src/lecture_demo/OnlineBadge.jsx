// import { useState, useEffect } from "react";
import { useOnlineStatus } from "./useOnlineStatus";
// 인터넷 상태에 따른 온/오프를 표시하는 뱃지
function OnlineBadge() {
    // const [isOnline, setIsOnline] = useState(true);
    // useEffect(() => { /* online 과 offline 감지 + 정리 */ }, []);
    const isOnline = useOnlineStatus();
    return <p>{isOnline ? '✅ 온라인' : '❌ 오프라인'}</p>
}
export default OnlineBadge;