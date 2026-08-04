import {
    addMonths,
    addWeeks,
    isSameMonth,
    isSameWeek,
    isThisWeek,
    isToday,
    isTomorrow,
    parseISO,
} from "date-fns"

export const checkIsToday = (date: string) => {
    return isToday(parseISO(date))
}

export const checkIsTomorrow = (date: string) => {
    return isTomorrow(parseISO(date))
}

export const checkIsThisWeek = (date: string) => {
    return isThisWeek(parseISO(date), {
        weekStartsOn: 1,
    })
}

export const checkIsNextWeek = (date: string) => {
    const taskDate = parseISO(date)

    return isSameWeek(taskDate, addWeeks(new Date(), 1), {
        weekStartsOn: 1,
    })
}

export const checkIsNextMonth = (date: string) => {
    const taskDate = parseISO(date)

    return isSameMonth(taskDate, addMonths(new Date(), 1))
}
