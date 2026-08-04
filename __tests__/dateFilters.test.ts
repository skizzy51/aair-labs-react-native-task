import {
    checkIsNextMonth,
    checkIsNextWeek,
    checkIsThisWeek,
    checkIsToday,
    checkIsTomorrow,
} from "@/utils/dateFilters"

const NOW = new Date(2026, 7, 4, 12, 0, 0)

beforeEach(() => {
    jest.useFakeTimers()
    jest.setSystemTime(NOW)
})

afterEach(() => {
    jest.useRealTimers()
})

const iso = (y: number, m: number, d: number, h = 12) =>
    new Date(y, m - 1, d, h).toISOString()

describe("checkIsToday", () => {
    it("returns true for the current date", () => {
        expect(checkIsToday(iso(2026, 8, 4))).toBe(true)
    })

    it("returns false for a different date", () => {
        expect(checkIsToday(iso(2026, 8, 5))).toBe(false)
    })
})

describe("checkIsTomorrow", () => {
    it("returns true for the day after today", () => {
        expect(checkIsTomorrow(iso(2026, 8, 5))).toBe(true)
    })

    it("returns false for today", () => {
        expect(checkIsTomorrow(iso(2026, 8, 4))).toBe(false)
    })

    it("returns false for two days from now", () => {
        expect(checkIsTomorrow(iso(2026, 8, 6))).toBe(false)
    })
})

describe("checkIsThisWeek", () => {
    // Week is Mon 2026-08-03 through Sun 2026-08-09 (weekStartsOn: 1)
    it("returns true for a date later in the same week", () => {
        expect(checkIsThisWeek(iso(2026, 8, 7))).toBe(true)
    })

    it("returns true for the first day of the week (Monday)", () => {
        expect(checkIsThisWeek(iso(2026, 8, 3))).toBe(true)
    })

    it("returns false for a date in the following week", () => {
        expect(checkIsThisWeek(iso(2026, 8, 10))).toBe(false)
    })

    it("returns false for a date in the previous week", () => {
        expect(checkIsThisWeek(iso(2026, 7, 27))).toBe(false)
    })
})

describe("checkIsNextWeek", () => {
    // Next week is Mon 2026-08-10 through Sun 2026-08-16
    it("returns true for a date in the following week", () => {
        expect(checkIsNextWeek(iso(2026, 8, 12))).toBe(true)
    })

    it("returns false for a date in the current week", () => {
        expect(checkIsNextWeek(iso(2026, 8, 4))).toBe(false)
    })

    it("returns false for a date two weeks out", () => {
        expect(checkIsNextWeek(iso(2026, 8, 19))).toBe(false)
    })
})

describe("checkIsNextMonth", () => {
    it("returns true for a date in the following calendar month", () => {
        expect(checkIsNextMonth(iso(2026, 9, 15))).toBe(true)
    })

    it("returns false for a date in the current month", () => {
        expect(checkIsNextMonth(iso(2026, 8, 20))).toBe(false)
    })

    it("returns false for a date two months out", () => {
        expect(checkIsNextMonth(iso(2026, 10, 1))).toBe(false)
    })

    it("handles year rollover (December -> January)", () => {
        jest.setSystemTime(new Date(2026, 11, 15, 12, 0, 0)) // Dec 15, 2026
        expect(checkIsNextMonth(iso(2027, 1, 10))).toBe(true)
    })
})
