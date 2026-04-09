// import { LevelCard } from "./LevelCard";
// import "./KanjiLevelSelector.css";

// const KanjiLevelSelector = () => (
//     <div className="level-grid">
//         {["N1", "N2", "N3", "N4", "N5"].map((level) => (
//             <LevelCard key={level} level={level} />
//         ))}
//     </div>
// );

// export default KanjiLevelSelector;

// import React, { useState, useCallback } from "react";
// import styles from "./KanjiLeveSelector.module.css";

// // Type definitions for level data
// type JLPTLevel = "N1" | "N2" | "N3" | "N4" | "N5";

// interface LevelMetadata {
//     fullName: string;
//     kanjiCount: string;
//     icon: string;
//     description: string;
// }

// // Rich metadata for each JLPT level
// const levelsMetadata: Record<JLPTLevel, LevelMetadata> = {
//     N1: {
//         fullName: "Advanced 上級",
//         kanjiCount: "2,000+ kanji",
//         icon: "🐉",
//         description: "Master complex texts, newspapers & academic papers",
//     },
//     N2: {
//         fullName: "Upper-Intermediate 上中級",
//         kanjiCount: "~1,000 kanji",
//         icon: "🌸",
//         description: "Understand daily topics & nuanced expressions",
//     },
//     N3: {
//         fullName: "Intermediate 中級",
//         kanjiCount: "~370 kanji",
//         icon: "🗻",
//         description: "Navigate everyday conversations & short articles",
//     },
//     N4: {
//         fullName: "Elementary 基礎",
//         kanjiCount: "~170 kanji",
//         icon: "🍣",
//         description: "Basic reading & familiar daily topics",
//     },
//     N5: {
//         fullName: "Beginner 初級",
//         kanjiCount: "~80 kanji",
//         icon: "🍡",
//         description: "Hiragana, katakana & fundamental kanji",
//     },
// };

// // Props for the LevelCard component
// interface LevelCardProps {
//     level: JLPTLevel;
//     onSelect: (level: JLPTLevel) => void;
//     isSelected: boolean;
// }

// // Individual Level Card Component
// const LevelCard: React.FC<LevelCardProps> = ({ level, onSelect, isSelected }) => {
//     const metadata = levelsMetadata[level];
//     const [isHovered, setIsHovered] = useState(false);

//     const handleClick = useCallback(() => {
//         onSelect(level);
//     }, [level, onSelect]);

//     return (
//         <div
//             className={`${styles.levelCard} ${isSelected ? styles.selected : ""}`}
//             onClick={handleClick}
//             onMouseEnter={() => setIsHovered(true)}
//             onMouseLeave={() => setIsHovered(false)}
//             role="button"
//             tabIndex={0}
//             aria-label={`Select JLPT ${level} level: ${metadata.fullName}, ${metadata.kanjiCount}`}
//             onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     handleClick();
//                 }
//             }}
//         >
//             <div className={styles.cardGlow} />
//             <div className={styles.levelBadge}>JLPT</div>
//             <div className={`${styles.levelNumber} ${isHovered ? styles.levelNumberHover : ""}`}>{level}</div>
//             <div className={styles.levelTitle}>{metadata.fullName}</div>
//             <div className={styles.kanjiCount}>
//                 <span className={styles.countNumber}>{metadata.kanjiCount}</span>
//             </div>
//             <div className={styles.cardDecoration}>
//                 <span className={styles.decorationIcon}>{metadata.icon}</span>
//                 {isHovered && <span className={styles.decorationArrow}>→</span>}
//             </div>
//             <div className={styles.cardDescription}>{metadata.description}</div>
//         </div>
//     );
// };

// // Main KanjiLevelSelector Component
// const KanjiLevelSelector: React.FC = () => {
//     // Order levels as requested: N1 through N5
//     const levelOrder: JLPTLevel[] = ["N1", "N2", "N3", "N4", "N5"];
//     const [selectedLevel, setSelectedLevel] = useState<JLPTLevel | null>(null);
//     const [feedbackMessage, setFeedbackMessage] = useState<string>("✨ Tap any level to begin your kanji journey");

//     const handleLevelSelect = useCallback((level: JLPTLevel) => {
//         setSelectedLevel(level);
//         const metadata = levelsMetadata[level];
//         setFeedbackMessage(`📖 Selected: ${level} · ${metadata.fullName} — ${metadata.kanjiCount} ${metadata.icon}`);

//         // Optional: You could integrate with a router or dispatch an event here
//         console.log(`[Kanji Selector] Level ${level} selected — ${metadata.kanjiCount}`);
//     }, []);

//     const handleReset = useCallback(() => {
//         setSelectedLevel(null);
//         setFeedbackMessage("✨ Tap any level to begin your kanji journey");
//     }, []);

//     return (
//         <div className={styles.container}>
//             <div className={styles.appCard}>
//                 {/* Header Section */}
//                 <div className={styles.header}>
//                     <h1 className={styles.title}>
//                         漢字 · ステップ
//                         <span className={styles.titleAccent}>Kanji Mastery</span>
//                     </h1>
//                     <div className={styles.japaneseAccent}>JLPT Navigator</div>
//                     <p className={styles.subtitle}>Choose your proficiency level — unlock thousands of kanji with curated paths</p>
//                 </div>

//                 {/* Level Grid Section */}
//                 <div className={styles.levelGrid}>
//                     {levelOrder.map((level) => (
//                         <LevelCard key={level} level={level} onSelect={handleLevelSelect} isSelected={selectedLevel === level} />
//                     ))}
//                 </div>

//                 {/* Interactive Feedback Panel */}
//                 <div className={styles.feedbackPanel}>
//                     <div className={styles.feedbackContent}>
//                         <span className={styles.feedbackIcon}>{selectedLevel ? levelsMetadata[selectedLevel].icon : "🎌"}</span>
//                         <span className={styles.feedbackText}>{feedbackMessage}</span>
//                     </div>
//                     {selectedLevel && (
//                         <button onClick={handleReset} className={styles.resetButton} aria-label="Clear selection">
//                             <span className={styles.resetIcon}>⟳</span> Clear selection
//                         </button>
//                     )}
//                     <div className={styles.footerHint}>
//                         <span className={styles.hintDot}>●</span> Click any card — start mastering kanji
//                     </div>
//                 </div>

//                 {/* Decorative elements */}
//                 <div className={styles.bgDecoration1} />
//                 <div className={styles.bgDecoration2} />
//             </div>
//         </div>
//     );
// };

// export default KanjiLevelSelector;

// KanjiLevelSelector.tsx
import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./KanjiLeveSelector.module.css";

type JLPTLevel = "N1" | "N2" | "N3" | "N4" | "N5";

interface LevelMetadata {
    fullName: string;
    kanjiCount: string;
    icon: string;
    description: string;
    color: string;
}

const levelsMetadata: Record<JLPTLevel, LevelMetadata> = {
    N1: {
        fullName: "Advanced 上級",
        kanjiCount: "2,000+ kanji",
        icon: "🐉",
        description: "Master complex texts, newspapers & academic papers",
        color: "#c41e3a",
    },
    N2: {
        fullName: "Upper-Intermediate 上中級",
        kanjiCount: "~1,000 kanji",
        icon: "🌸",
        description: "Understand daily topics & nuanced expressions",
        color: "#d45a2b",
    },
    N3: {
        fullName: "Intermediate 中級",
        kanjiCount: "~370 kanji",
        icon: "🗻",
        description: "Navigate everyday conversations & short articles",
        color: "#e8961e",
    },
    N4: {
        fullName: "Elementary 基礎",
        kanjiCount: "~170 kanji",
        icon: "🍣",
        description: "Basic reading & familiar daily topics",
        color: "#f0c45a",
    },
    N5: {
        fullName: "Beginner 初級",
        kanjiCount: "~80 kanji",
        icon: "🍡",
        description: "Hiragana, katakana & fundamental kanji",
        color: "#7cb342",
    },
};

interface LevelCardProps {
    level: JLPTLevel;
    onSelect: (level: JLPTLevel) => void;
    isSelected: boolean;
}

const LevelCard: React.FC<LevelCardProps> = ({ level, onSelect, isSelected }) => {
    const metadata = levelsMetadata[level];
    const [isHovered, setIsHovered] = React.useState(false);

    const handleClick = useCallback(() => {
        onSelect(level);
    }, [level, onSelect]);

    return (
        <div
            className={`${styles.levelCard} ${isSelected ? styles.selected : ""}`}
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            role="button"
            tabIndex={0}
            aria-label={`Select JLPT ${level} level: ${metadata.fullName}, ${metadata.kanjiCount}`}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleClick();
                }
            }}
        >
            <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 50% 0%, ${metadata.color}20, transparent 70%)` }} />
            <div className={styles.levelBadge}>JLPT</div>
            <div className={`${styles.levelNumber} ${isHovered ? styles.levelNumberHover : ""}`}>{level}</div>
            <div className={styles.levelTitle}>{metadata.fullName}</div>
            <div className={styles.kanjiCount}>
                <span className={styles.countNumber}>{metadata.kanjiCount}</span>
            </div>
            <div className={styles.cardDecoration}>
                <span className={styles.decorationIcon}>{metadata.icon}</span>
                {isHovered && <span className={styles.decorationArrow}>→</span>}
            </div>
            <div className={styles.cardDescription}>{metadata.description}</div>
        </div>
    );
};

const KanjiLevelSelector: React.FC = () => {
    const navigate = useNavigate();
    const [selectedLevel, setSelectedLevel] = React.useState<JLPTLevel | null>(null);
    const [feedbackMessage, setFeedbackMessage] = React.useState<string>("✨ Tap any level to begin your kanji journey");

    const handleLevelSelect = useCallback(
        (level: JLPTLevel) => {
            setSelectedLevel(level);
            const metadata = levelsMetadata[level];
            setFeedbackMessage(`📖 Selected: ${level} · ${metadata.fullName} — ${metadata.kanjiCount} ${metadata.icon}`);

            // Add a small delay before navigation for visual feedback
            setTimeout(() => {
                // Navigate to the session page with the selected level
                navigate(`/session/${level.toLowerCase()}`);
            }, 500);
        },
        [navigate],
    );

    const handleReset = useCallback(() => {
        setSelectedLevel(null);
        setFeedbackMessage("✨ Tap any level to begin your kanji journey");
    }, []);

    const levelOrder: JLPTLevel[] = ["N1", "N2", "N3", "N4", "N5"];

    return (
        <div className={styles.container}>
            <div className={styles.appCard}>
                {/* Header Section */}
                <div className={styles.header}>
                    <h1 className={styles.title}>
                        漢字 · ステップ
                        <span className={styles.titleAccent}>Kanji Mastery</span>
                    </h1>
                    <div className={styles.japaneseAccent}>JLPT Navigator</div>
                    <p className={styles.subtitle}>Choose your proficiency level — unlock thousands of kanji with curated paths</p>
                </div>

                {/* Level Grid Section */}
                <div className={styles.levelGrid}>
                    {levelOrder.map((level) => (
                        <LevelCard key={level} level={level} onSelect={handleLevelSelect} isSelected={selectedLevel === level} />
                    ))}
                </div>

                {/* Interactive Feedback Panel */}
                <div className={styles.feedbackPanel}>
                    <div className={styles.feedbackContent}>
                        <span className={styles.feedbackIcon}>{selectedLevel ? levelsMetadata[selectedLevel].icon : "🎌"}</span>
                        <span className={styles.feedbackText}>{feedbackMessage}</span>
                    </div>
                    {selectedLevel && (
                        <button onClick={handleReset} className={styles.resetButton} aria-label="Clear selection">
                            <span className={styles.resetIcon}>⟳</span> Clear selection
                        </button>
                    )}
                    <div className={styles.footerHint}>
                        <span className={styles.hintDot}>●</span> Click any card — start mastering kanji
                    </div>
                </div>

                {/* Decorative elements */}
                <div className={styles.bgDecoration1} />
                <div className={styles.bgDecoration2} />
            </div>
        </div>
    );
};

export default KanjiLevelSelector;
