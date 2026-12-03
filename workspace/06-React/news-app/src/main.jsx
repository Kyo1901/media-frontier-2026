import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// index.html → main.jsx → App.jsx
createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
