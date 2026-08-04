import { LightTheme } from "@/constants/theme"
import { AppDispatch } from "@/redux/store"
import { removeTodo, Todo, toggleTodo } from "@/redux/todoReducer"
import { formatTaskDate } from "@/utils/formatTaskDate"
import Feather from "@expo/vector-icons/Feather"
import FontAwesome5 from "@expo/vector-icons/FontAwesome5"
import Ionicons from "@expo/vector-icons/Ionicons"
import { useTheme } from "@react-navigation/native"
import { useState } from "react"
import {
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native"
import { useDispatch } from "react-redux"

interface TodoItemProps {
    item: Todo
}

export default function TodoItem({ item }: TodoItemProps) {
    const [activeTodo, setActiveTodo] = useState<string>()
    const theme = useTheme() as AppTheme
    const { colors } = useTheme() as AppTheme
    const styles = createStyles(theme)
    const dispatch = useDispatch<AppDispatch>()

    function activateDropdown(id: string) {
        if (activeTodo === id) {
            setActiveTodo(undefined)
        } else if (activeTodo !== id) {
            setActiveTodo(id)
        }
    }
    return (
        <Pressable
            onPress={() => activateDropdown(item.id)}
            style={styles.todoCont}
        >
            <View style={styles.todo}>
                <View style={{ gap: 8, flex: 1 }}>
                    <Text
                        style={{
                            color: colors.textPrimary,
                            fontWeight: 600,
                            fontSize: 20,
                        }}
                    >
                        {item.title}
                    </Text>
                    {item.description.length > 0 ? (
                        <Text
                            style={{
                                color: colors.textSecondary,
                                fontWeight: 600,
                            }}
                            numberOfLines={
                                activeTodo !== item.id ? 1 : undefined
                            }
                        >
                            {item.description}
                        </Text>
                    ) : null}
                    <View
                        style={{
                            flexDirection: "row",
                            gap: 5,
                            alignItems: "center",
                            opacity: 0.6,
                        }}
                    >
                        <FontAwesome5
                            name="calendar-alt"
                            size={14}
                            color={colors.textPrimary}
                        />
                        <Text
                            style={{
                                color: colors.textPrimary,
                                fontWeight: 400,
                                fontSize: 12,
                            }}
                        >
                            {formatTaskDate(item.date)}
                        </Text>
                    </View>

                    <Text
                        style={{
                            color: item.completed
                                ? colors.complete
                                : colors.incomplete,
                            fontWeight: 500,
                            // marginLeft: "auto",
                            // marginHorizontal: "auto",
                        }}
                    >
                        {item.completed ? "Completed" : "Incomplete"}
                    </Text>
                </View>
                <Feather
                    name="chevron-down"
                    size={20}
                    color={colors.textPrimary}
                />
            </View>
            {activeTodo === item.id && (
                <View
                    style={{
                        flexDirection: "row",
                        gap: 20,
                        marginTop: 15,
                        justifyContent: "space-between",
                    }}
                >
                    {item.completed ? (
                        <TouchableOpacity
                            style={styles.incomplete}
                            onPress={() => dispatch(toggleTodo(item.id))}
                        >
                            <Ionicons
                                name="refresh-outline"
                                size={20}
                                color="white"
                            />
                            <Text
                                style={{
                                    color: "white",
                                    fontSize: 14,
                                }}
                            >
                                Mark as Incomplete
                            </Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            style={styles.complete}
                            onPress={() => dispatch(toggleTodo(item.id))}
                        >
                            <Ionicons
                                name="checkmark-circle"
                                size={20}
                                color="white"
                            />
                            <Text
                                style={{
                                    color: "white",
                                    fontSize: 14,
                                }}
                            >
                                Mark as Complete
                            </Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        onPress={() => dispatch(removeTodo(item.id))}
                        style={styles.delete}
                    >
                        <Feather name="trash-2" size={20} color="white" />
                        <Text
                            style={{
                                color: "white",
                                fontSize: 14,
                            }}
                        >
                            Delete
                        </Text>
                    </TouchableOpacity>
                </View>
            )}
        </Pressable>
    )
}

type AppTheme = typeof LightTheme

const createStyles = (theme: AppTheme) =>
    StyleSheet.create({
        todoCont: {
            borderBottomColor: theme.colors.divider,
            paddingVertical: 15,
            borderBottomWidth: 0.17,
        },
        todo: {
            flexDirection: "row",
            gap: 10,
            alignItems: "center",
        },
        addTodo: {
            backgroundColor: theme.colors.primary,
            borderRadius: 100,
            padding: 15,
            position: "absolute",
            bottom: "5%",
            right: "5%",
        },
        complete: {
            gap: 5,
            flex: 1,
            alignItems: "center",
            backgroundColor: theme.colors.completeBtn,
            borderRadius: 10,
            flexDirection: "row",
            padding: 12,
        },
        incomplete: {
            gap: 5,
            flex: 1,
            alignItems: "center",
            backgroundColor: theme.colors.incompleteBtn,
            borderRadius: 10,
            flexDirection: "row",
            padding: 12,
        },
        delete: {
            gap: 5,
            alignItems: "center",
            backgroundColor: "red",
            borderRadius: 10,
            padding: 12,
            flexDirection: "row",
        },
    })
