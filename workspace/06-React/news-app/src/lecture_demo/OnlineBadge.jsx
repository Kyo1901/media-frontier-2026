import { useState, useEffect } from "react";
// 인터넷 상태에 따른 온/오프를 표시하는 뱃지
function OnlineBadge() {
    const [isOnline, setIsOnline] = useState(true);
    useEffect(() => { /* online 과 offline 감지 + 정리 */ }, []);
    return <p>{isOnline ? '✅ 온라인' : '❌ 오프라인'}</p>
}
export default OnlineBadge;