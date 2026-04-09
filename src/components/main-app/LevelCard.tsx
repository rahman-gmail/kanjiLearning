// src/components/LevelCard.tsx
import { Button } from "@mui/material";
import "./LevelCard.css";

type LevelCardProps = {
    level: string;
};

export const LevelCard = ({ level }: LevelCardProps) => {
    return (
        <Button
            variant="contained"
            className="level-card"
            href={`/learn/${level.toLowerCase()}`}
            sx={{
                background: `linear-gradient(to right, #4facfe ${0}%, #2c3e50 ${0}%)`,
                p: 4,
                fontSize: "1.5rem",
                color: "white",
            }}
        >
            <div className="level-content">
                <h2>{level}</h2>
            </div>
        </Button>
    );
};
