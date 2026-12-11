// import { useState } from "react"
import { useFormInput } from "./useFormInput";

function FormDemo() {
    // const [writer, setWriter] = useState("조채원");
    // const [title, setTitle] = useState("");

    // 훅에서 전달한 객체를 분리하여 하나씩 저장
    const {writer, onChangeWriter} = useFormInput("조채원");

    // 훅에서 전달한 객체를 그대로 저장
    //  → input 태그에서 전개하여 사용 
    const title = useFormInput("");
    return (
        <div>
            <input value={writer} onChange={onChangeWriter} />
            <input {...title} />
            
        </div>
    );
}
export default FormDemo;