import {useState, useEffect} from 'react'
export function useOnlineStatus() {
    const [isOnline, setIsOnline] = useState(true);
    useEffect(() => {
        /* online 과 offline 감지 + 정리 */
    }, []);
    return isOnline;// 훅을 사용하는 곳에서 사용할 값
}