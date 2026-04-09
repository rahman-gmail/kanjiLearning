import { LevelCard } from "./LevelCard";
import "./KanjiLevelSelector.css";

const KanjiLevelSelector = () => (
    <div className="level-grid">
        {["N1", "N2", "N3", "N4", "N5"].map((level) => (
            <LevelCard key={level} level={level} />
        ))}
    </div>
);

export default KanjiLevelSelector;
