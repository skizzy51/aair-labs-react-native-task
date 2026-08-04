import TodoItem from "@/components/Todo"
import { LightTheme } from "@/constants/theme"
import { AppDispatch, RootState } from "@/redux/store"
import { setTheme, Todo } from "@/redux/todoReducer"
import {
    checkIsNextMonth,
    checkIsNextWeek,
    checkIsThisWeek,
    checkIsToday,
    checkIsTomorrow,
} from "@/utils/dateFilters"
import Feather from "@expo/vector-icons/Feather"
import { useTheme } from "@react-navigation/native"
import { router } from "expo-router"
import { useState } from "react"
import {
    FlatList,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { useDispatch, useSelector } from "react-redux"

const APP_DIRECTORY_NAME = "whisper-app-files"
const ACCENT_COLOR = "#0A84FF"

export default function Index() {
    const { todos, themeMode } = useSelector((state: RootState) => state.todos)
    const dispatch = useDispatch<AppDispatch>()
    const { colors } = useTheme() as AppTheme
    const theme = useTheme() as AppTheme
    const styles = createStyles(theme)
    const [mode, setMode] = useState<string>("all")

    const filters = [
        "all",
        "completed",
        "incomplete",
        "today",
        "tomorrow",
        "this Week",
        "next Week",
        "next Month",
    ]

    const toggleSwitch = () => {
        dispatch(setTheme(themeMode === "dark" ? "light" : "dark"))
    }

    function sortTodos(todos: Todo[]) {
        if (mode === "all") return todos
        else if (mode === "completed")
            return todos.filter((todo) => todo.completed)
        else if (mode === "incomplete")
            return todos.filter((todo) => !todo.completed)
        else if (mode === "today")
            return todos.filter((todo) => checkIsToday(todo.date))
        else if (mode === "tomorrow")
            return todos.filter((todo) => checkIsTomorrow(todo.date))
        else if (mode === "thisWeek")
            return todos.filter((todo) => checkIsThisWeek(todo.date))
        else if (mode === "nextWeek")
            return todos.filter((todo) => checkIsNextWeek(todo.date))
        else if (mode === "nextMonth")
            return todos.filter((todo) => checkIsNextMonth(todo.date))
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View
                    style={{
                        flexDirection: "row",
                        justifyContent: "flex-end",
                        gap: 5,
                        alignItems: "center",
                    }}
                >
                    <Text style={{ color: colors.textPrimary }}>
                        Dark mode :
                    </Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={
                            themeMode === "dark" ? "#f5dd4b" : "#f4f3f4"
                        }
                        ios_backgroundColor="#3e3e3e"
                        onValueChange={toggleSwitch}
                        value={themeMode === "dark"}
                    />
                </View>

                <Text style={styles.header}>My Tasks</Text>
                <Text
                    style={{
                        fontSize: 13,
                        marginTop: 5,
                        color: colors.textSecondary,
                    }}
                >
                    Stay organized, get things done
                </Text>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={{ flexGrow: 0 }}
                    contentContainerStyle={{
                        marginTop: 20,
                        flexDirection: "row",
                        gap: 10,
                        alignItems: "center",
                    }}
                >
                    {filters.map((filter) => (
                        <Pressable
                            key={filter}
                            onPress={() => setMode(filter.replaceAll(" ", ""))}
                            style={
                                mode === filter.replaceAll(" ", "")
                                    ? styles.headerBtnSelected
                                    : styles.headerBtn
                            }
                        >
                            <Text
                                style={{
                                    color:
                                        mode === filter.replaceAll(" ", "")
                                            ? colors.headerBtnText
                                            : colors.textGray,
                                    fontWeight: 500,
                                    textTransform: "capitalize",
                                }}
                            >
                                {filter}
                            </Text>
                        </Pressable>
                    ))}
                </ScrollView>

                <View style={styles.listParent}>
                    {todos.length > 0 ? (
                        <FlatList
                            data={sortTodos(todos)}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => <TodoItem item={item} />}
                            style={styles.listContainer}
                        />
                    ) : (
                        <View
                            style={{
                                flex: 1,
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <Image
                                style={styles.noTasks}
                                source={require("../assets/images/no-tasks.png")}
                            />
                            <Text
                                style={{
                                    color: colors.textPrimary,
                                    fontSize: 24,
                                    fontWeight: 600,
                                }}
                            >
                                No tasks yet
                            </Text>
                            <Text
                                style={{
                                    color: colors.textPrimary,
                                    fontWeight: 300,
                                    marginTop: 5,
                                }}
                            >
                                Tap the + button to add your first task
                            </Text>
                        </View>
                    )}

                    <TouchableOpacity
                        onPress={() => router.push("/add-task")}
                        style={styles.addTodo}
                    >
                        <Feather
                            name="plus"
                            size={30}
                            color="white"
                            style={{ flexShrink: 0 }}
                        />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

type AppTheme = typeof LightTheme

const createStyles = (theme: AppTheme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            paddingHorizontal: 20,
            // paddingVertical: 50,
            backgroundColor: theme.colors.background,
            position: "relative",
        },
        header: {
            fontSize: 25,
            fontWeight: 700,
            marginTop: 8,
            color: theme.colors.textPrimary,
        },
        headerBtn: {
            backgroundColor: theme.colors.headerBtnInactiveBg,
            paddingHorizontal: 25,
            paddingVertical: 6,
            borderRadius: 50,
        },
        headerBtnSelected: {
            backgroundColor: theme.colors.headerBtnActiveBg,
            paddingHorizontal: 25,
            paddingVertical: 6,
            borderRadius: 50,
        },
        listParent: {
            flex: 1,
            marginTop: 20,
            borderRadius: 15,
            borderColor: theme.colors.border,
            shadowColor: theme.colors.shadow,
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: 0.2,
            shadowRadius: 1.41,
        },
        listContainer: {
            backgroundColor: theme.colors.surface,
            flex: 1,
            borderRadius: 15,
            paddingHorizontal: 20,
            borderWidth: 0.2,
            borderColor: theme.colors.border,
        },
        addTodo: {
            backgroundColor: theme.colors.primary,
            borderRadius: 100,
            padding: 15,
            position: "absolute",
            bottom: "5%",
            right: "5%",
        },
        noTasks: {
            width: 300,
            height: 300,
        },
    })
