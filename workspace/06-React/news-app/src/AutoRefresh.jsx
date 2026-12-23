import {useEffect} from "react"

// 일정시간마다 파일을 다시 가져오도록 하자.
function AutoRefresh({increase, refresh}) {
    useEffect(() => {
        console.log("[타이머] 등록");
        const id = setInterval(() => increase(), 1000);

        // 10초마다 새로 고침(갱신)
        const refreshId = setInterval(() => refresh(), 10000);

        // 정리할 때 두 타이머를 같이 해제 
        return () => {
            console.log("[타이머] 해제");
            clearInterval(id);
            clearInterval(refreshId);
        }
    }, []);
    return null;
}

export default AutoRefresh;