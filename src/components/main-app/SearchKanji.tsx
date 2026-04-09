// src/components/KanjiSession.tsx
import { useState, useMemo } from "react";
import { TextField, List, ListItem, ListItemText, Box, ListItemButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { type KanjiInfo } from "../../types/types";

interface PropsKanjiSearchComponent {
    kanjiData: KanjiInfo[];
    selected: (index: number) => void;
}

export const KanjiSearch = (props: PropsKanjiSearchComponent) => {
    const [searchTerm, setSearchTerm] = useState("");

    // Memoized search results
    const searchResults = useMemo(() => {
        if (!searchTerm.trim()) return [];

        const term = searchTerm.toLowerCase();
        return props.kanjiData.filter(
            (kanji) =>
                kanji.Kanji.includes(term) || // Kanji character match
                kanji.Meaning.some((r) => r.includes(term)) || // English meaning
                kanji.Reading.some((r) => r.includes(term))
        );
    }, [searchTerm, props.kanjiData]);

    const handleSelectKanji = (kanji: KanjiInfo) => {
        setSearchTerm("");
        let idx = kanji.Index <= 0 ? 1 : kanji.Index;
        idx = kanji.Index > props.kanjiData.length ? props.kanjiData.length : kanji.Index;
        props.selected(idx - 1);
    };

    return (
        <>
            {/* Search Bar */}
            <Box sx={{ mb: 4 }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search kanji by character, meaning, or reading..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                        startAdornment: <SearchIcon sx={{ mr: 1 }} />,
                    }}
                />

                {/* Search Results Dropdown */}
                {searchTerm && searchResults.length > 0 && (
                    <List
                        sx={{
                            maxHeight: 300,
                            overflow: "auto",
                            border: "1px solid #ddd",
                            mt: 1,
                        }}
                    >
                        {searchResults.length > 0 ? (
                            searchResults.map((kanji: KanjiInfo) => (
                                <ListItemButton key={kanji.Kanji} onClick={() => handleSelectKanji(kanji)}>
                                    <ListItemText
                                        primary={
                                            <Box component="span" sx={{ display: "flex", alignItems: "center" }}>
                                                <Box
                                                    component="span"
                                                    sx={{
                                                        fontSize: "1.5rem",
                                                        minWidth: "2em",
                                                        textAlign: "center",
                                                        mr: 2,
                                                    }}
                                                >
                                                    {kanji.Kanji}
                                                </Box>
                                                <Box component="span">{kanji.Meaning?.join(", ")}</Box>
                                            </Box>
                                        }
                                        secondary={`Reading: ${kanji.Reading?.join(", ")} `}
                                        sx={{
                                            ".MuiListItemText-secondary": {
                                                whiteSpace: "nowrap",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                            },
                                        }}
                                    />
                                </ListItemButton>
                            ))
                        ) : (
                            <ListItem>
                                <ListItemText primary="No matching kanji found" sx={{ color: "text.secondary", textAlign: "center" }} />
                            </ListItem>
                        )}
                    </List>
                )}
            </Box>
        </>
    );
};
