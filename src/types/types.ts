// src/types.ts
export interface KanjiReading {
    onyomi: string[];
    kunyomi: string[];
}

export interface Kanji {
    character: string;
    readings: KanjiReading;
    meaning: string;
    gif: string;
}

export interface WorldList {
    Words: string;
    WordsReading: string[];
    WordsMeaning: [];
}
export interface KanjiInfo {
    Index: number;
    Kanji: string;
    KanjiImage: string;
    KanjiLevel: number;
    Reading: string[];
    Meaning: string[];
    WordList: WorldList[];
}

export interface KanjiFileInfo {
    FileName: string;
    Content: KanjiInfo[];
}

export enum OptionsEnum {
    READING = "Reading",
    MEANING = "two",
    WORD_READING = "three",
    WORD_MEANING = "four",
}

export type OptionComponentProps = {
    activeOption: OptionsEnum;
    setActiveOption: (option: OptionsEnum) => void;
};

export enum JLPT_LEVEL {
    N5 = 0,
    N4,
    N3,
    N2,
    N1,
}
