import { LightTheme } from "@/constants/theme"
import { AppDispatch, RootState } from "@/redux/store"
import { addTodo, setTheme } from "@/redux/todoReducer"
import Feather from "@expo/vector-icons/Feather"
import FontAwesome5 from "@expo/vector-icons/FontAwesome5"
import DateTimePicker from "@react-native-community/datetimepicker"
import { useTheme } from "@react-navigation/native"
import { router } from "expo-router"
import { useState } from "react"
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Pressable,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    useColorScheme,
    View,
} from "react-native"
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context"
import { useDispatch, useSelector } from "react-redux"

export default function AddTask() {
    const { themeMode } = useSelector((state: RootState) => state.todos)
    const systemTheme = useColorScheme()
    const dispatch = useDispatch<AppDispatch>()
    const { colors } = useTheme() as AppTheme
    const theme = useTheme() as AppTheme
    const styles = createStyles(theme)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [date, setDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState("Select date")
    const [selectedTime, setSelectedTime] = useState("Select time")
    const [mode, setMode] = useState<PickerMode>("date")
    const [show, setShow] = useState(false)

    type PickerMode = "date" | "time"

    const showMode = (currentMode: PickerMode) => {
        setShow(!show)
        setMode(currentMode)
    }

    const showDatepicker = () => {
        showMode("date")
    }

    const showTimepicker = () => {
        showMode("time")
    }

    function createTask() {
        if (title.length < 1) {
            return Alert.alert("Task must have a title")
        }
        if (selectedDate === "Select date" || selectedTime === "Select time") {
            return Alert.alert("Set date and time")
        }
        const task = {
            title,
            date: date.toISOString(),
            description,
        }
        dispatch(addTodo(task))
        router.back()
    }

    const toggleSwitch = () => {
        dispatch(setTheme(themeMode === "dark" ? "light" : "dark"))
    }

    const handleTasksReady = (splitTasks: string[]) => {
        // splitTasks is e.g. ["Buy provisions", "Call mom"]
        console.log(splitTasks)
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <TouchableWithoutFeedback
                    onPress={Keyboard.dismiss}
                    accessible={false}
                    style={{ flex: 1 }}
                >
                    <KeyboardAvoidingView style={{ flex: 1 }}>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={styles.topBtn}
                            >
                                <Feather
                                    name="chevron-left"
                                    size={26}
                                    color={colors.textPrimary}
                                />
                            </TouchableOpacity>

                            <View
                                style={{
                                    flexDirection: "row",
                                    gap: 5,
                                    alignItems: "center",
                                }}
                            >
                                <Text style={{ color: colors.textPrimary }}>
                                    Dark mode :
                                </Text>
                                <Switch
                                    trackColor={{
                                        false: "#767577",
                                        true: "#81b0ff",
                                    }}
                                    thumbColor={
                                        themeMode === "dark"
                                            ? "#f5dd4b"
                                            : "#f4f3f4"
                                    }
                                    ios_backgroundColor="#3e3e3e"
                                    onValueChange={toggleSwitch}
                                    value={themeMode === "dark"}
                                />
                            </View>
                        </View>
                        <Text style={styles.header}>Add Task</Text>
                        <Text
                            style={{
                                fontSize: 13,
                                marginTop: 5,
                                color: colors.textSecondary,
                            }}
                        >
                            Create a new task
                        </Text>
                        <Text
                            style={{
                                marginTop: 20,
                                color: colors.textPrimary,
                                fontWeight: 600,
                            }}
                        >
                            Task Title
                        </Text>
                        <TextInput
                            value={title}
                            onChangeText={(text) => setTitle(text)}
                            style={styles.titleInput}
                            placeholder="e.g Design homepage mockup"
                            placeholderTextColor={colors.textSecondary}
                        />

                        <Text
                            style={{
                                marginTop: 20,
                                color: colors.textPrimary,
                                fontWeight: 600,
                            }}
                        >
                            Task Description (optional)
                        </Text>
                        <TextInput
                            style={styles.descInput}
                            placeholder="Add more details about this task..."
                            placeholderTextColor={colors.textSecondary}
                            multiline={true}
                            numberOfLines={4}
                            textAlignVertical="top"
                            onChangeText={(text) => setDescription(text)}
                            value={description}
                        />

                        <View
                            style={{
                                flexDirection: "row",
                                gap: 15,
                                justifyContent: "space-between",
                                marginTop: 20,
                            }}
                        >
                            <Pressable
                                onPress={showDatepicker}
                                style={styles.dateTimeBtns}
                            >
                                <FontAwesome5
                                    name="calendar-alt"
                                    size={16}
                                    color={colors.textSecondary}
                                />
                                <Text style={{ color: colors.textSecondary }}>
                                    {selectedDate}
                                </Text>
                                <Feather
                                    name="chevron-down"
                                    size={14}
                                    color={colors.textPrimary}
                                />
                            </Pressable>
                            <Pressable
                                onPress={showTimepicker}
                                style={styles.dateTimeBtns}
                            >
                                <FontAwesome5
                                    name="clock"
                                    size={16}
                                    color={colors.textSecondary}
                                />
                                <Text style={{ color: colors.textSecondary }}>
                                    {selectedTime}
                                </Text>
                                <Feather
                                    name="chevron-down"
                                    size={14}
                                    color={colors.textPrimary}
                                />
                            </Pressable>
                        </View>
                        {show && (
                            <DateTimePicker
                                themeVariant={
                                    themeMode === "system"
                                        ? systemTheme === "dark"
                                            ? "dark"
                                            : "light"
                                        : themeMode === "dark"
                                          ? "dark"
                                          : "light"
                                }
                                testID="dateTimePicker"
                                value={date}
                                mode={mode}
                                is24Hour={true}
                                onValueChange={(event, selectedDate) => {
                                    setDate(selectedDate)
                                    if (mode === "date") {
                                        setSelectedDate(
                                            selectedDate
                                                .toLocaleString()
                                                .split(",")[0],
                                        )
                                    } else if (mode === "time") {
                                        setSelectedTime(
                                            selectedDate
                                                .toLocaleString()
                                                .split(",")[1],
                                        )
                                    }
                                }}
                                style={{
                                    marginTop: 10,
                                    padding: 0,
                                    marginLeft: mode === "date" ? 0 : "auto",
                                }}
                                onDismiss={() => setShow(false)}
                            />
                        )}

                        <TouchableOpacity
                            onPress={() => {
                                setSelectedDate("Select date")
                                setSelectedTime("Select time")
                            }}
                            style={styles.reset}
                        >
                            <Text
                                style={{
                                    fontWeight: 600,
                                    color: colors.primary,
                                }}
                            >
                                Reset Date & Time
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={createTask}
                            style={styles.createBtn}
                        >
                            <Feather
                                name="plus-circle"
                                size={18}
                                color="white"
                            />
                            <Text style={{ fontWeight: 600, color: "white" }}>
                                Create Task
                            </Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </TouchableWithoutFeedback>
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
        topBtn: {
            borderRadius: "100%",
            backgroundColor: theme.colors.headerBtnInactiveBg,
            padding: 10,
        },
        header: {
            fontSize: 25,
            fontWeight: 700,
            marginTop: 8,
            color: theme.colors.textPrimary,
        },
        titleInput: {
            marginTop: 5,
            borderColor: theme.colors.checkboxBorder,
            borderWidth: 0.2,
            padding: 14,
            borderRadius: 10,
            shadowColor: theme.colors.shadow,
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: 0,
            shadowRadius: 1.41,
            elevation: 1,
            color: theme.colors.textPrimary,
        },
        descInput: {
            borderColor: theme.colors.checkboxBorder,
            borderWidth: 0.2,
            padding: 14,
            borderRadius: 10,
            shadowColor: theme.colors.shadow,
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: 0,
            shadowRadius: 1.41,
            elevation: 1,
            color: theme.colors.textPrimary,
            height: 100,
            marginTop: 5,
        },
        dateTimeBtns: {
            flexDirection: "row",
            alignItems: "center",
            gap: 7,
            padding: 15,
            borderColor: theme.colors.checkboxBorder,
            borderRadius: 10,
            borderWidth: 0.2,
            shadowColor: theme.colors.shadow,
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: 0,
            shadowRadius: 1.41,
            elevation: 1,
        },
        createBtn: {
            backgroundColor: theme.colors.primary,
            borderRadius: 10,
            width: "100%",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            paddingVertical: 17,
            marginTop: 7,
        },
        reset: {
            borderColor: theme.colors.primaryLight,
            borderRadius: 10,
            borderWidth: 1,
            width: "100%",
            marginTop: "auto",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            paddingVertical: 17,
        },
    })
