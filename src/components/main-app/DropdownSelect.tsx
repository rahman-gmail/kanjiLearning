import { useState, useRef, useEffect, forwardRef, type ForwardedRef, useImperativeHandle } from "react";
import type { KanjiInfo } from "../../types/types";
import "./DropdownSelect.css";

interface DropdownSelectProps {
    items: KanjiInfo[];
    onSelect: (index: number) => void;
    placeholder?: string;
}

export interface DropdownSelectRef {
    reset: () => void;
}

const DropdownSelect = forwardRef<DropdownSelectRef, DropdownSelectProps>(({ items, onSelect, placeholder = "Select..." }, ref: ForwardedRef<DropdownSelectRef>) => {
    const [inputValue, setInputValue] = useState("");
    const [filteredItems, setFilteredItems] = useState<KanjiInfo[]>(items);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<KanjiInfo | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Expose reset function to parent via ref
    useImperativeHandle(ref, () => ({
        reset: () => {
            setInputValue("");
            setSelectedItem(null);
            setIsOpen(false);
        },
    }));

    useEffect(() => {
        const filtered = items.filter((item) => item.Kanji.toLowerCase().includes(inputValue.toLowerCase()));
        setFilteredItems(filtered);
    }, [inputValue, items]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
        if (!isOpen) setIsOpen(true);
    };

    const handleItemClick = (item: KanjiInfo) => {
        setSelectedItem(item);
        setInputValue(item.Kanji);
        let idx = item.Index <= 0 ? 1 : item.Index;
        idx = item.Index > items.length ? items.length : item.Index;
        onSelect(idx - 1);
        setIsOpen(false);
    };

    const handleInputClick = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="dropdown-select" ref={dropdownRef}>
            <input type="text" value={inputValue} onChange={handleInputChange} onClick={handleInputClick} placeholder={placeholder} className="dropdown-input" />
            {isOpen && (
                <ul className="dropdown-list">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <li key={item.Kanji} onClick={() => handleItemClick(item)} className={`dropdown-item ${selectedItem?.Kanji === item.Kanji ? "selected" : ""}`}>
                                {item.Kanji}
                            </li>
                        ))
                    ) : (
                        <li className="dropdown-item no-results">No results found</li>
                    )}
                </ul>
            )}
        </div>
    );
});

DropdownSelect.displayName = "DropdownSelect";

export { DropdownSelect };
