// 상태를 관리하기 위한 useState 도구를 가져온다.
import { useState } from "react";

function Counter() {
    // let count = 0;
    const [count, setCount] = useState(0);
    // count: 카운트 횟수가 저장된 변수
    // setCount: 카운트를 설정하기 위한 함수
    // → 모두 읽기 전용이기 때문에 해당 파일에서 직접 수정하는 것은 되지 않는다.

    return (
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
    );
}

export default Counter;
