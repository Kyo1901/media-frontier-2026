import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// JSX(JavaScript + XML)
//  - 리액트에서 사용하는 JavaScript 의 확장된 문법
//  - JavaScript 안에서 HTML 처럼 생긴 코드를 작성
createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* App.jsx 파일(컴포넌트)을 화면에 그린다. */}
        <App />
    </StrictMode>,
);
