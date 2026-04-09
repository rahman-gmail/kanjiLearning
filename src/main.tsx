import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>,
);

// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom"; // ← Only ONE Router here
// import App from "./App.tsx";

// ReactDOM.createRoot(document.getElementById("root")!).render(
//     <React.StrictMode>
//         <BrowserRouter>
//             {" "}
//             {/* ← Router only here, at the root */}
//             <App />
//         </BrowserRouter>
//     </React.StrictMode>,
// );
