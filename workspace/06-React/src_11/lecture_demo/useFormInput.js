import {useState} from "react"

// 입력 요소의 상태 변수와 onChange 이벤트 핸들러를 하나의 객체로 반환 
export function useFormInput(initial) {
    const [value, setValue] = useState(initial);
    const onChange = e => setValue(e.target.value);
    // 여러 데이터를 반환하려면 배열([...]) 또는 객체({...})
    // return {value:value, onChange:onChange};
    return {value, onChange};
    // → 키와 값이 동일한 식별자인 경우에는 아래와 같이 작성할 수 있다.
}