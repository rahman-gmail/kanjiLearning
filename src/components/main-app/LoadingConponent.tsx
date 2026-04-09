import { Box, CircularProgress, Typography } from "@mui/material";

const LoadingComponent = ({ level }: { level: string }) => {
    return (
        <Box
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "background.paper",
                zIndex: 9999,
            }}
        >
            <CircularProgress
                size={60}
                thickness={5}
                sx={{
                    color: "primary.main",
                    mb: 2,
                    animation: "spin 1s linear infinite",
                    "@keyframes spin": {
                        "0%": { transform: "rotate(0deg)" },
                        "100%": { transform: "rotate(360deg)" },
                    },
                }}
            />
            <Typography variant="h6" sx={{ color: "text.primary" }}>
                Loading {level} Kanji...
            </Typography>
        </Box>
    );
};

export default LoadingComponent;

// // Usage in your component
// if (loading) {
//   return <LoadingComponent level={level} />;
// }
