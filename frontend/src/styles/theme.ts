import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#4338CA",
        },
        secondary: {
            main: "#06B6D4",
        },
        background: {
            default: "#0F172A",
        },
    },
    typography: {
        fontFamily: "Poppins",
    },
});

export default theme;