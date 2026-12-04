// 상태를 관리하기 위한 useState 도구를 가져온다.
import { useState } from "react";

// 상태 관리 대상인 count 를 조작하기 위한 함수를
// 외부에 작성할 경우 에러가 발생 
//  → setCount 함수 자체가 Counter() 함수 내에서 받아온다.
//  → Counter() 함수 내에 increase() 함수를 정의
// function increase() {
//     setCount(count + 1);
//     console.log("Count: " + count);
// }

function Counter() {
    // let count = 0;
    const [count, setCount] = useState(0);
    // count: 카운트 횟수가 저장된 변수
    // setCount: 카운트를 설정하기 위한 함수
    // → 모두 읽기 전용이기 때문에 해당 파일에서 직접 수정하는 것은 되지 않는다.

    // 변수 count 를 증가시키는 함수
    function increase() {
        setCount(count + 1);
        console.log("Count: " + count);
    }

    return (
        <button onClick={increase}>
            Count: {count}
        </button>
    );
}

export default Counter;
