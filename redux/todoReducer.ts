import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit"

export type ThemeMode = "light" | "dark" | "system"

export interface Todo {
    id: string
    title: string
    completed: boolean
    date: string
    description: string
}

interface TodoPayload {
    title: string
    date: string
    description: string
}

export interface TodoState {
    todos: Todo[]
    themeMode: string
}

const initialState: TodoState = {
    todos: [
        // {
        //     id: nanoid(),
        //     title: "Go to work",
        //     completed: false,
        //     date: new Date().toISOString(),
        // },
        // {
        //     id: nanoid(),
        //     title: "Pick kids from school",
        //     completed: false,
        //     date: new Date().toISOString(),
        // },
        // {
        //     id: nanoid(),
        //     title: "Submit code report",
        //     completed: true,
        //     date: new Date().toISOString(),
        // },
        // {
        //     id: nanoid(),
        //     title: "Take clothes out the dryer",
        //     completed: false,
        //     date: new Date().toISOString(),
        // },
        // {
        //     id: nanoid(),
        //     title: "Do dishes",
        //     completed: true,
        //     date: new Date().toISOString(),
        // },
    ],
    themeMode: "system",
}

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<TodoPayload>) => {
            const task = {
                completed: false,
                id: nanoid(),
                ...action.payload,
            }
            state.todos.push(task)
        },

        removeTodo: (state, action: PayloadAction<string>) => {
            state.todos = state.todos.filter(
                (todo) => todo.id !== action.payload,
            )
        },

        toggleTodo: (state, action: PayloadAction<string>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload)

            if (todo) {
                todo.completed = !todo.completed
            }
        },

        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.themeMode = action.payload
        },
    },
})

export const { addTodo, removeTodo, toggleTodo, setTheme } = todoSlice.actions

export default todoSlice.reducer
