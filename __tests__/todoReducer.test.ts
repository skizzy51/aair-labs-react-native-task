import reducer, {
    addTodo,
    removeTodo,
    setTheme,
    TodoState,
    toggleTodo,
} from "@/redux/todoReducer"

describe("todoReducer", () => {
    const getInitialState = (): TodoState => ({
        todos: [],
        themeMode: "system",
    })

    it("returns the initial state when passed an unknown action", () => {
        const state = reducer(undefined, { type: "@@INIT" })
        expect(state.todos).toEqual([])
        expect(state.themeMode).toBe("system")
    })

    describe("addTodo", () => {
        it("adds a new todo with completed defaulted to false", () => {
            const payload = {
                title: "Buy groceries",
                date: "2026-08-05T10:00:00.000Z",
                description: "Milk, eggs, bread",
            }

            const state = reducer(getInitialState(), addTodo(payload))

            expect(state.todos).toHaveLength(1)
            expect(state.todos[0]).toMatchObject({
                title: "Buy groceries",
                date: "2026-08-05T10:00:00.000Z",
                description: "Milk, eggs, bread",
                completed: false,
            })
        })

        it("assigns a unique, non-empty id to each new todo", () => {
            const payload = {
                title: "Task",
                date: "2026-08-05T10:00:00.000Z",
                description: "",
            }

            const state = reducer(getInitialState(), addTodo(payload))

            expect(typeof state.todos[0].id).toBe("string")
            expect(state.todos[0].id.length).toBeGreaterThan(0)
        })

        it("appends to existing todos without mutating other entries", () => {
            const existing: TodoState = {
                todos: [
                    {
                        id: "existing-1",
                        title: "Existing task",
                        completed: true,
                        date: "2026-08-01T00:00:00.000Z",
                        description: "",
                    },
                ],
                themeMode: "light",
            }

            const state = reducer(
                existing,
                addTodo({
                    title: "New task",
                    date: "2026-08-06T00:00:00.000Z",
                    description: "",
                }),
            )

            expect(state.todos).toHaveLength(2)
            expect(state.todos[0]).toEqual(existing.todos[0])
            expect(state.todos[1].title).toBe("New task")
        })

        it("generates different ids for two todos added back to back", () => {
            let state = getInitialState()
            state = reducer(
                state,
                addTodo({
                    title: "A",
                    date: "2026-08-05T00:00:00.000Z",
                    description: "",
                }),
            )
            state = reducer(
                state,
                addTodo({
                    title: "B",
                    date: "2026-08-05T00:00:00.000Z",
                    description: "",
                }),
            )

            expect(state.todos[0].id).not.toBe(state.todos[1].id)
        })
    })

    describe("removeTodo", () => {
        it("removes the todo matching the given id", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: false,
                        date: "",
                        description: "",
                    },
                    {
                        id: "2",
                        title: "B",
                        completed: false,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, removeTodo("1"))

            expect(result.todos).toHaveLength(1)
            expect(result.todos[0].id).toBe("2")
        })

        it("leaves state unchanged if the id does not exist", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: false,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, removeTodo("does-not-exist"))

            expect(result.todos).toHaveLength(1)
            expect(result.todos[0].id).toBe("1")
        })

        it("handles removing from an empty list without throwing", () => {
            const result = reducer(getInitialState(), removeTodo("anything"))
            expect(result.todos).toEqual([])
        })
    })

    describe("toggleTodo", () => {
        it("flips completed from false to true", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: false,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, toggleTodo("1"))
            expect(result.todos[0].completed).toBe(true)
        })

        it("flips completed from true to false", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: true,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, toggleTodo("1"))
            expect(result.todos[0].completed).toBe(false)
        })

        it("does nothing if the id does not match any todo", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: false,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, toggleTodo("missing"))
            expect(result.todos[0].completed).toBe(false)
        })

        it("only toggles the matching todo, leaving others untouched", () => {
            const state: TodoState = {
                todos: [
                    {
                        id: "1",
                        title: "A",
                        completed: false,
                        date: "",
                        description: "",
                    },
                    {
                        id: "2",
                        title: "B",
                        completed: false,
                        date: "",
                        description: "",
                    },
                ],
                themeMode: "system",
            }

            const result = reducer(state, toggleTodo("1"))
            expect(result.todos[0].completed).toBe(true)
            expect(result.todos[1].completed).toBe(false)
        })
    })

    describe("setTheme", () => {
        it.each(["light", "dark", "system"] as const)(
            "sets themeMode to %s",
            (mode) => {
                const result = reducer(getInitialState(), setTheme(mode))
                expect(result.themeMode).toBe(mode)
            },
        )
    })
})
