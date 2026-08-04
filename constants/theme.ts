import {
    DefaultTheme,
    DarkTheme as NavigationDarkTheme,
} from "@react-navigation/native"

export const LightTheme = {
    ...DefaultTheme,
    dark: false,
    colors: {
        ...DefaultTheme.colors,
        primary: "#1A64FD",
        primaryLight: "#6298FA",

        background: "#FCFCFC",
        surface: "#FFFFFF",

        textPrimary: "#0F0F10",
        textSecondary: "#848a94",
        textGray: "#767A84",
        headerBtnText: "#1A64FD",
        headerBtnActiveBg: "#e5eeff",
        headerBtnInactiveBg: "#f3f3f3",
        checkboxBorder: "#c6c7ca",

        border: "#B4BBCB",
        divider: "#ccd6df",
        shadow: "#848a94",
        complete: "#1f9531a7",
        incomplete: "#ff9d00ab",
        completeBtn: "#2dc844",
        incompleteBtn: "#e4a136",
    },
}

export const DarkTheme = {
    ...NavigationDarkTheme,
    dark: true,
    colors: {
        ...NavigationDarkTheme.colors,
        primary: "#1A64FD",
        primaryLight: "#6298FA",

        background: "#030303",
        surface: "#121212",

        textPrimary: "#ffffff",
        textSecondary: "#dfdfdf",
        textGray: "#bcbfc6",
        headerBtnText: "#e6edfe",
        headerBtnActiveBg: "#1c56c2",
        headerBtnInactiveBg: "#3a3a3a",
        checkboxBorder: "#c6c7ca",

        border: "#ffffff",
        divider: "#ccd6df",
        shadow: "#e6e5e5",
        complete: "#1f9531a7",
        incomplete: "#ff9d00ab",
        completeBtn: "#2dc844",
        incompleteBtn: "#e4a136",
    },
}
