// src/theme.ts
import { createTheme } from "@mui/material/styles";

export const getTheme = (direction: "ltr" | "rtl") =>
  createTheme({
    direction,
    typography: {
      fontFamily: direction === "rtl" ? '"Noto Sans Arabic", sans-serif' : "Roboto, sans-serif",
      fontSize: direction === "rtl" ? 19 : 16, // Adjusted down by 5%
    },
  });
