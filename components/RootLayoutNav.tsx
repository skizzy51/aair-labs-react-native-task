import { DarkTheme, LightTheme } from "@/constants/theme"
import { RootState } from "@/redux/store"
import { ThemeProvider } from "@react-navigation/native"
import { Stack } from "expo-router"
import { useColorScheme } from "react-native"
import { useSelector } from "react-redux"

export default function RootLayoutNav() {
    const { themeMode } = useSelector((state: RootState) => state.todos)
    const systemTheme = useColorScheme()
    const mode =
        themeMode === "system"
            ? systemTheme === "dark"
                ? DarkTheme
                : LightTheme
            : themeMode === "dark"
              ? DarkTheme
              : LightTheme

    return (
        <ThemeProvider value={mode}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "slide_from_right",
                    // gestureEnabled: false,
                }}
            >
                <Stack.Screen name="index" />
                <Stack.Screen name="add-task" />
            </Stack>
        </ThemeProvider>
    )
}
