// import { useState, useEffect, useRef } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { Typography, IconButton, Stack, Box, CircularProgress } from "@mui/material";
// import { ArrowBackIos, ArrowForwardIos, Home, VolumeUp } from "@mui/icons-material";
// import { type KanjiInfo } from "../../types/types";
// import { KanjiSearch } from "./SearchKanji";
// import { DropdownSelect, type DropdownSelectRef } from "./DropdownSelect";
// //import LoadingComponent from "./LoadingConponent";

// export const KanjiSession = () => {
//     const navigate = useNavigate();
//     const { level } = useParams<{ level: string }>();
//     const [currentIndex, setCurrentIndex] = useState(0);
//     const [kanjiData, setKanjiData] = useState<KanjiInfo[]>([]);
//     const [loading, setLoading] = useState(true);

//     // Mock data fetch - replace with your actual data loading
//     useEffect(() => {
//         const loadData = async () => {
//             try {
//                 const response = await fetch(`/kanji-data/${level}.json`);
//                 const data = await response.json();
//                 setKanjiData(data);
//             } catch (error) {
//                 console.error("Failed to load kanji data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         loadData();
//     }, [level]);

//     const handleNext = () => {
//         setCurrentIndex((prev) => Math.min(prev + 1, kanjiData.length - 1));
//         handleReset();
//     };

//     const handlePrev = () => {
//         setCurrentIndex((prev) => Math.max(prev - 1, 0));
//         handleReset();
//     };

//     const playAudio = () => {
//         // Implement text-to-speech functionality here
//         console.log("Playing audio for:", kanjiData[currentIndex].Kanji);
//     };

//     const dropdownRef = useRef<DropdownSelectRef>(null);
//     const handleReset = () => {
//         if (dropdownRef.current) {
//             dropdownRef.current.reset();
//         }
//     };

//     if (loading) {
//         return (
//             <Box className="loading-container">
//                 <CircularProgress />
//                 <Typography>Loading {level} Kanji...</Typography>
//             </Box>
//         );
//     }

//     // if (loading) {
//     //     return (
//     //         <Box
//     //             sx={{
//     //                 display: "flex",
//     //                 flexDirection: "column",
//     //                 alignItems: "center",
//     //                 justifyContent: "center",
//     //                 minHeight: "300px",
//     //                 gap: 2,
//     //                 background: "rgba(255, 255, 255, 0.8)",
//     //                 borderRadius: 2,
//     //                 p: 4,
//     //                 boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
//     //                 animation: "fadeIn 0.5s ease-out",
//     //                 "@keyframes fadeIn": {
//     //                     from: { opacity: 0, transform: "translateY(10px)" },
//     //                     to: { opacity: 1, transform: "translateY(0)" },
//     //                 },
//     //             }}
//     //         >
//     //             <CircularProgress
//     //                 size={60}
//     //                 thickness={4}
//     //                 sx={{
//     //                     color: "primary.main",
//     //                     animation: "pulse 1.5s ease-in-out infinite",
//     //                     "@keyframes pulse": {
//     //                         "0%": { transform: "scale(1)", opacity: 1 },
//     //                         "50%": { transform: "scale(1.1)", opacity: 0.7 },
//     //                         "100%": { transform: "scale(1)", opacity: 1 },
//     //                     },
//     //                 }}
//     //             />
//     //             <Typography
//     //                 variant="h6"
//     //                 sx={{
//     //                     color: "text.secondary",
//     //                     fontWeight: 500,
//     //                     mt: 2,
//     //                     background: "linear-gradient(90deg, #555, #999, #555)",
//     //                     backgroundSize: "200% auto",
//     //                     backgroundClip: "text",
//     //                     textFillColor: "transparent",
//     //                     animation: "shimmer 2s linear infinite",
//     //                     "@keyframes shimmer": {
//     //                         "0%": { backgroundPosition: "0% center" },
//     //                         "100%": { backgroundPosition: "200% center" },
//     //                     },
//     //                 }}
//     //             >
//     //                 Loading {level} Kanji...
//     //             </Typography>
//     //             <Typography
//     //                 variant="caption"
//     //                 sx={{
//     //                     color: "text.disabled",
//     //                     mt: 1,
//     //                     fontStyle: "italic",
//     //                 }}
//     //             >
//     //                 Preparing your kanji journey
//     //             </Typography>
//     //         </Box>
//     //     );
//     // }

//     const currentKanji = kanjiData[currentIndex];

//     return (
//         <>
//             <IconButton onClick={() => navigate("/")} className="home-button" sx={{ position: "fixed", top: 16, left: 16 }}>
//                 <Home fontSize="large" />
//             </IconButton>

//             <div className="kanji-session-container">
//                 {/* Navigation Header */}
//                 <header className="session-header">
//                     <Typography variant="h6" className="level-indicator">
//                         JLPT {level?.toUpperCase()}
//                     </Typography>
//                     <div className="progress-indicator">
//                         {currentIndex + 1} / {kanjiData.length}
//                     </div>
//                     <KanjiSearch
//                         kanjiData={kanjiData}
//                         selected={(idx: number) => {
//                             setCurrentIndex(idx);
//                             handleReset();
//                         }}
//                     />
//                     <Stack gap={1} direction={"row"}>
//                         <IconButton onClick={handlePrev} disabled={currentIndex === 0} className="nav-button prev-button">
//                             <ArrowBackIos />
//                         </IconButton>
//                         <IconButton onClick={handleNext} disabled={currentIndex === kanjiData.length - 1} className="nav-button next-button">
//                             <ArrowForwardIos />
//                         </IconButton>
//                         <DropdownSelect
//                             ref={dropdownRef}
//                             items={kanjiData}
//                             onSelect={(idx: number) => {
//                                 setCurrentIndex(idx);
//                             }}
//                         />
//                     </Stack>
//                 </header>

//                 {/* Main Kanji Display */}
//                 <main className="kanji-display-area">
//                     <div className="kanji-card">
//                         <div className="kanji-character">
//                             {currentKanji.Kanji}
//                             <IconButton onClick={playAudio} className="audio-button">
//                                 <VolumeUp />
//                             </IconButton>
//                         </div>

//                         <div className="kanji-details">
//                             <Typography variant="body1" className="reading">
//                                 <span className="label">Reading : </span> {currentKanji.Reading.join(", ")}
//                             </Typography>

//                             <Typography variant="body2" className="meaning">
//                                 <span className="label">Meaning : </span> {currentKanji.Meaning?.join(", ")}
//                             </Typography>

//                             <img src={`/gifs/${level}/${currentKanji.KanjiImage}`} alt={`${currentKanji.Kanji} stroke order`} className="stroke-gif" />
//                         </div>
//                     </div>
//                 </main>

//                 {/* Example Words Section */}
//                 <section className="example-words">
//                     <Typography variant="h6" className="section-title">
//                         Example Words
//                     </Typography>
//                     <ul className="word-list">
//                         {currentKanji.WordList.map((word, idx) => (
//                             <li key={idx} className="word-item">
//                                 <Typography>
//                                     <span className="word">{word.Words}</span>({word.WordsReading?.join(", ")}): {word.WordsMeaning?.join(", ")}
//                                 </Typography>
//                             </li>
//                         ))}
//                     </ul>
//                 </section>
//             </div>
//         </>
//     );
// };

import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Typography, IconButton, Stack, Box, CircularProgress } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos, Home, VolumeUp, Search, MenuBook, Stars, AutoAwesome } from "@mui/icons-material";
import { type KanjiInfo } from "../../types/types";
import { KanjiSearch } from "./SearchKanji";
import { DropdownSelect, type DropdownSelectRef } from "./DropdownSelect";
import styles from "./KanjiSession.module.css";

export const KanjiSession = () => {
    const navigate = useNavigate();
    const { level } = useParams<{ level: string }>();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [kanjiData, setKanjiData] = useState<KanjiInfo[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFlipped, setIsFlipped] = useState(false);
    const [showParticles, setShowParticles] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const response = await fetch(`/kanji-data/${level}.json`);
                const data = await response.json();
                setKanjiData(data);
            } catch (error) {
                console.error("Failed to load kanji data:", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [level]);

    const handleNext = () => {
        setIsFlipped(false);
        setShowParticles(true);
        setTimeout(() => setShowParticles(false), 500);
        setCurrentIndex((prev) => Math.min(prev + 1, kanjiData.length - 1));
        handleReset();
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
        handleReset();
    };

    const playAudio = () => {
        console.log("Playing audio for:", kanjiData[currentIndex].Kanji);
        // Add your TTS implementation here
    };

    const dropdownRef = useRef<DropdownSelectRef>(null);
    const handleReset = () => {
        if (dropdownRef.current) {
            dropdownRef.current.reset();
        }
    };

    const handleCardClick = () => {
        setIsFlipped(!isFlipped);
    };

    if (loading) {
        return (
            <Box className={styles.loadingContainer}>
                <div className={styles.loadingContent}>
                    <div className={styles.loadingRing}>
                        <CircularProgress size={80} thickness={3} className={styles.loadingSpinner} />
                        <div className={styles.loadingKanji}>文</div>
                    </div>
                    <Typography variant="h5" className={styles.loadingText}>
                        Preparing {level?.toUpperCase()} Journey
                    </Typography>
                    <Typography variant="body2" className={styles.loadingSubtext}>
                        Unlocking ancient wisdom...
                    </Typography>
                    <div className={styles.loadingDots}>
                        <span>●</span>
                        <span>●</span>
                        <span>●</span>
                    </div>
                </div>
            </Box>
        );
    }

    const currentKanji = kanjiData[currentIndex];
    const progress = ((currentIndex + 1) / kanjiData.length) * 100;

    return (
        <>
            {/* Magestic Background Elements */}
            <div className={styles.bgOrb1} />
            <div className={styles.bgOrb2} />
            <div className={styles.bgGrid} />
            <div className={styles.particleContainer}>
                {showParticles &&
                    Array.from({ length: 30 }).map((_, i) => (
                        <div
                            key={i}
                            className={styles.particle}
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 0.5}s`,
                                animationDuration: `${0.8 + Math.random() * 0.5}s`,
                            }}
                        />
                    ))}
            </div>

            {/* Home Button with Elegant Design */}
            <IconButton onClick={() => navigate("/")} className={styles.homeButton}>
                <Home className={styles.homeIcon} />
                <span className={styles.homeTooltip}>Return to Sanctuary</span>
            </IconButton>

            <div className={styles.container}>
                {/* Navigation Header - Magestic Bar */}
                <header className={styles.header}>
                    <div className={styles.headerGlow} />
                    <div className={styles.levelBadge}>
                        <Stars className={styles.starIcon} />
                        <Typography variant="h6" className={styles.levelText}>
                            JLPT {level?.toUpperCase()}
                        </Typography>
                        <AutoAwesome className={styles.starIcon} />
                    </div>

                    <div className={styles.progressSection}>
                        <div className={styles.progressWrapper}>
                            <div className={styles.progressBar}>
                                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                            </div>
                            <Typography className={styles.progressText}>
                                <span className={styles.currentCount}>{currentIndex + 1}</span>
                                <span className={styles.separator}>/</span>
                                <span className={styles.totalCount}>{kanjiData.length}</span>
                                <span className={styles.progressLabel}>Sacred Scrolls</span>
                            </Typography>
                        </div>
                    </div>

                    <div className={styles.controlsSection}>
                        <KanjiSearch
                            kanjiData={kanjiData}
                            selected={(idx: number) => {
                                setCurrentIndex(idx);
                                handleReset();
                                setIsFlipped(false);
                            }}
                        />
                        <Stack direction="row" spacing={1.5}>
                            <IconButton onClick={handlePrev} disabled={currentIndex === 0} className={`${styles.navButton} ${styles.prevButton}`}>
                                <ArrowBackIos className={styles.navIcon} />
                            </IconButton>
                            <IconButton onClick={handleNext} disabled={currentIndex === kanjiData.length - 1} className={`${styles.navButton} ${styles.nextButton}`}>
                                <ArrowForwardIos className={styles.navIcon} />
                            </IconButton>
                            <DropdownSelect
                                ref={dropdownRef}
                                items={kanjiData}
                                onSelect={(idx: number) => {
                                    setCurrentIndex(idx);
                                    setIsFlipped(false);
                                }}
                            />
                        </Stack>
                    </div>
                </header>

                {/* Main Kanji Display - Majestic 3D Card */}
                <main className={styles.mainArea}>
                    <div className={styles.cardContainer} onClick={handleCardClick}>
                        <div className={`${styles.kanjiCard} ${isFlipped ? styles.flipped : ""}`}>
                            {/* Front Side */}
                            <div className={styles.cardFront}>
                                <div className={styles.cardInner}>
                                    <div className={styles.kanjiGlow} />
                                    <div className={styles.kanjiCharacter}>
                                        {currentKanji.Kanji}
                                        <IconButton
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                playAudio();
                                            }}
                                            className={styles.audioButton}
                                        >
                                            <VolumeUp className={styles.audioIcon} />
                                            <span className={styles.audioTooltip}>Listen to Pronunciation</span>
                                        </IconButton>
                                    </div>
                                    <div className={styles.flipHint}>
                                        <MenuBook className={styles.flipIcon} />
                                        <span>tap to reveal wisdom</span>
                                    </div>
                                </div>
                            </div>

                            {/* Back Side */}
                            <div className={styles.cardBack}>
                                <div className={styles.cardInner}>
                                    <div className={styles.detailsSection}>
                                        <div className={styles.detailItem}>
                                            <span className={styles.detailLabel}>読</span>
                                            <Typography className={styles.reading}>{currentKanji.Reading.join(" · ")}</Typography>
                                        </div>
                                        <div className={styles.detailItem}>
                                            <span className={styles.detailLabel}>意</span>
                                            <Typography className={styles.meaning}>{currentKanji.Meaning?.join(" · ")}</Typography>
                                        </div>
                                        {currentKanji.KanjiImage && (
                                            <div className={styles.strokeOrder}>
                                                <img src={`/gifs/${level}/${currentKanji.KanjiImage}`} alt={`${currentKanji.Kanji} stroke order`} className={styles.strokeGif} />
                                                <span className={styles.strokeLabel}>Stroke Order</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className={styles.flipBackHint}>
                                        <span>tap to return</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Example Words - Elegant List */}
                <section className={styles.examplesSection}>
                    <div className={styles.sectionHeader}>
                        <div className={styles.sectionTitleWrapper}>
                            <span className={styles.sectionIcon}>📖</span>
                            <Typography variant="h6" className={styles.sectionTitle}>
                                Sacred Compounds
                            </Typography>
                            <div className={styles.titleDecoration} />
                        </div>
                        <Typography variant="caption" className={styles.sectionSubtitle}>
                            Words that carry this spirit
                        </Typography>
                    </div>

                    <div className={styles.wordGrid}>
                        {currentKanji.WordList.map((word, idx) => (
                            <div key={idx} className={styles.wordCard}>
                                <div className={styles.wordGlow} />
                                <div className={styles.wordRank}>#{idx + 1}</div>
                                <div className={styles.wordContent}>
                                    <span className={styles.wordKanji}>{word.Words}</span>
                                    <div className={styles.wordDetails}>
                                        <span className={styles.wordReading}>{word.WordsReading?.join(" · ")}</span>
                                        <span className={styles.wordMeaning}>{word.WordsMeaning?.join(" · ")}</span>
                                    </div>
                                </div>
                                <div className={styles.wordBorder} />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
};
