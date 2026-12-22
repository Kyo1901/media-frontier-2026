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
        // setCount(count + 1);
        // setCount(count + 1);
        // → 한 번에 setCount() 를 두번 호출하면
        //   2가 증가하는 것이 아닌 1만 증가
        // → count 를 반영하고 다시 랜더링하는 과정을 따로 수행하는 것이기 때문에
        //   다음 count 가 이전 값을 사용하게 된다.

        console.log("Count: " + count);

        setCount((x) => x + 1);
        // setCount((x) => x + 1);
        // → 기존 count 값을 사용하는 것이 아닌
        //   React 가 기억하고 있는 직전 값을 받아서 사용한다.
        // → React 에서 직전 값을 화살표 함수로 연산하여 반영하고 그리기 때문에
        //   호출한 횟수만큼 적용된다.
    }

    function decrease() {
        setCount(count - 1);
        console.log("Count: " + count);
    }


    // 카운트를 1 증가하는 버튼 : Count 증가: ~
    // 카운트를 1 감소하는 버튼 : Count 감소: ~
    // 카운트를 0 으로 초기화하는 버튼 : Count 초기화: 0
    return (
        <>
            <button onClick={increase}>Count 증가: {count}</button>
            <button onClick={decrease}>Count 감소: {count}</button>
            <button onClick={() => setCount(0)}>Count 초기화: {count}</button>
        </>
    );
}

export default Counter;
