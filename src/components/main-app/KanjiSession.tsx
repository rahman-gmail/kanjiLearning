import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Typography, IconButton, Stack, Box, CircularProgress } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos, Home, VolumeUp } from "@mui/icons-material";
import { type KanjiInfo } from "../../types/types";
import { KanjiSearch } from "./SearchKanji";
import { DropdownSelect, type DropdownSelectRef } from "./DropdownSelect";
//import LoadingComponent from "./LoadingConponent";

export const KanjiSession = () => {
    const navigate = useNavigate();
    const { level } = useParams<{ level: string }>();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [kanjiData, setKanjiData] = useState<KanjiInfo[]>([]);
    const [loading, setLoading] = useState(true);

    // Mock data fetch - replace with your actual data loading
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
        setCurrentIndex((prev) => Math.min(prev + 1, kanjiData.length - 1));
        handleReset();
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
        handleReset();
    };

    const playAudio = () => {
        // Implement text-to-speech functionality here
        console.log("Playing audio for:", kanjiData[currentIndex].Kanji);
    };

    const dropdownRef = useRef<DropdownSelectRef>(null);
    const handleReset = () => {
        if (dropdownRef.current) {
            dropdownRef.current.reset();
        }
    };

    if (loading) {
        return (
            <Box className="loading-container">
                <CircularProgress />
                <Typography>Loading {level} Kanji...</Typography>
            </Box>
        );
    }

    // if (loading) {
    //     return (
    //         <Box
    //             sx={{
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 alignItems: "center",
    //                 justifyContent: "center",
    //                 minHeight: "300px",
    //                 gap: 2,
    //                 background: "rgba(255, 255, 255, 0.8)",
    //                 borderRadius: 2,
    //                 p: 4,
    //                 boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    //                 animation: "fadeIn 0.5s ease-out",
    //                 "@keyframes fadeIn": {
    //                     from: { opacity: 0, transform: "translateY(10px)" },
    //                     to: { opacity: 1, transform: "translateY(0)" },
    //                 },
    //             }}
    //         >
    //             <CircularProgress
    //                 size={60}
    //                 thickness={4}
    //                 sx={{
    //                     color: "primary.main",
    //                     animation: "pulse 1.5s ease-in-out infinite",
    //                     "@keyframes pulse": {
    //                         "0%": { transform: "scale(1)", opacity: 1 },
    //                         "50%": { transform: "scale(1.1)", opacity: 0.7 },
    //                         "100%": { transform: "scale(1)", opacity: 1 },
    //                     },
    //                 }}
    //             />
    //             <Typography
    //                 variant="h6"
    //                 sx={{
    //                     color: "text.secondary",
    //                     fontWeight: 500,
    //                     mt: 2,
    //                     background: "linear-gradient(90deg, #555, #999, #555)",
    //                     backgroundSize: "200% auto",
    //                     backgroundClip: "text",
    //                     textFillColor: "transparent",
    //                     animation: "shimmer 2s linear infinite",
    //                     "@keyframes shimmer": {
    //                         "0%": { backgroundPosition: "0% center" },
    //                         "100%": { backgroundPosition: "200% center" },
    //                     },
    //                 }}
    //             >
    //                 Loading {level} Kanji...
    //             </Typography>
    //             <Typography
    //                 variant="caption"
    //                 sx={{
    //                     color: "text.disabled",
    //                     mt: 1,
    //                     fontStyle: "italic",
    //                 }}
    //             >
    //                 Preparing your kanji journey
    //             </Typography>
    //         </Box>
    //     );
    // }

    const currentKanji = kanjiData[currentIndex];

    return (
        <>
            <IconButton onClick={() => navigate("/")} className="home-button" sx={{ position: "fixed", top: 16, left: 16 }}>
                <Home fontSize="large" />
            </IconButton>

            <div className="kanji-session-container">
                {/* Navigation Header */}
                <header className="session-header">
                    <Typography variant="h6" className="level-indicator">
                        JLPT {level?.toUpperCase()}
                    </Typography>
                    <div className="progress-indicator">
                        {currentIndex + 1} / {kanjiData.length}
                    </div>
                    <KanjiSearch
                        kanjiData={kanjiData}
                        selected={(idx: number) => {
                            setCurrentIndex(idx);
                            handleReset();
                        }}
                    />
                    <Stack gap={1} direction={"row"}>
                        <IconButton onClick={handlePrev} disabled={currentIndex === 0} className="nav-button prev-button">
                            <ArrowBackIos />
                        </IconButton>
                        <IconButton onClick={handleNext} disabled={currentIndex === kanjiData.length - 1} className="nav-button next-button">
                            <ArrowForwardIos />
                        </IconButton>
                        <DropdownSelect
                            ref={dropdownRef}
                            items={kanjiData}
                            onSelect={(idx: number) => {
                                setCurrentIndex(idx);
                            }}
                        />
                    </Stack>
                </header>

                {/* Main Kanji Display */}
                <main className="kanji-display-area">
                    <div className="kanji-card">
                        <div className="kanji-character">
                            {currentKanji.Kanji}
                            <IconButton onClick={playAudio} className="audio-button">
                                <VolumeUp />
                            </IconButton>
                        </div>

                        <div className="kanji-details">
                            <Typography variant="body1" className="reading">
                                <span className="label">Reading : </span> {currentKanji.Reading.join(", ")}
                            </Typography>

                            <Typography variant="body2" className="meaning">
                                <span className="label">Meaning : </span> {currentKanji.Meaning?.join(", ")}
                            </Typography>

                            <img src={`/gifs/${level}/${currentKanji.KanjiImage}`} alt={`${currentKanji.Kanji} stroke order`} className="stroke-gif" />
                        </div>
                    </div>
                </main>

                {/* Example Words Section */}
                <section className="example-words">
                    <Typography variant="h6" className="section-title">
                        Example Words
                    </Typography>
                    <ul className="word-list">
                        {currentKanji.WordList.map((word, idx) => (
                            <li key={idx} className="word-item">
                                <Typography>
                                    <span className="word">{word.Words}</span>({word.WordsReading?.join(", ")}): {word.WordsMeaning?.join(", ")}
                                </Typography>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </>
    );
};
