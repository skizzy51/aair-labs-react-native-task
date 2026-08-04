export function formatTaskDate(date: string): string {
    const taskDate = new Date(date)
    const now = new Date()

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const target = new Date(
        taskDate.getFullYear(),
        taskDate.getMonth(),
        taskDate.getDate(),
    )

    const diffInDays = Math.round(
        (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    )

    const time = taskDate.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
    })

    switch (diffInDays) {
        case 0:
            return `Today, ${time}`

        case -1:
            return `Yesterday, ${time}`

        case 1:
            return `Tomorrow, ${time}`

        default:
            return taskDate.toLocaleString()
    }
}
