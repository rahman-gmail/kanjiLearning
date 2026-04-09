import { Route, Routes } from "react-router-dom";
import KanjiLevelSelector from "./components/main-app/KanjiLevelSelector";
import { KanjiSession } from "./components/main-app/KanjiSession";
import "./App.css";

function App() {
    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<KanjiLevelSelector />} />
                <Route path="/learn/:level" element={<KanjiSession />} />
            </Routes>
        </div>
    );
}

export default App;
