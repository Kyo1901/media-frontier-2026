// import { useState } from "react"
import { useFormInput } from "./useFormInput";

function FormDemo() {
    // const [writer, setWriter] = useState("조채원");
    // const [title, setTitle] = useState("");

    // 훅에서 전달한 객체를 그대로 저장
    //  → input 태그에서 전개하여 사용 
    const writer = useFormInput("조채원");
    const title = useFormInput("");
    return (
        <div>
            <input {...writer} />
            <input {...title} />
            <p>미리보기: {title.value} - {writer.value}</p>
        </div>
    );
}
export default FormDemo;