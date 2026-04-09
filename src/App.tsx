// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import KanjiLevelSelector from "./components/main-app/KanjiLevelSelector";
// import { KanjiSession } from "./components/main-app/KanjiSession";
import "./App.css";

import { Routes, Route } from "react-router-dom";
import KanjiLevelSelector from "./components/main-app/KanjiLevelSelector";
import { KanjiSession } from "./components/main-app/KanjiSession";

function App() {
    return (
        <Routes>
            {/* Home route */}
            <Route path="/" element={<KanjiLevelSelector />} />

            {/* Session route - the colon indicates a dynamic parameter */}
            <Route path="/session/:level" element={<KanjiSession />} />

            {/* Optional: Add a catch-all route for debugging */}
            <Route path="*" element={<div>Page not found. Current path: {window.location.pathname}</div>} />
        </Routes>
    );
}

// function App() {
//     return (
//         <BrowserRouter>
//             <Routes>
//                 {/* Home page with level selector */}
//                 <Route path="/" element={<KanjiLevelSelector />} />

//                 {/* Session page for each level - dynamic route */}
//                 <Route path="/session/:level" element={<KanjiSession />} />

//                 {/* Optional: Redirect old routes */}
//                 <Route path="/session" element={<KanjiLevelSelector />} />
//             </Routes>
//         </BrowserRouter>
//     );
// }
export default App;
