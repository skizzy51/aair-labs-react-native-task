# aair-native-task

A React Native (Expo) task manager app — add tasks with a title, description, date, and time, filter them by status or due date, and track completion. Supports light and dark mode, with persisted state across app restarts.

## Screenshots

### Home screen

| Light mode                                                              | Dark mode                                                             |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Home screen, empty, light mode](./screenshots/homepage-lightmode.PNG) | ![Home screen, empty, dark mode](./screenshots/homepage-darkmode.PNG) |

### Task list with filters

| Light mode                                                           | Dark mode                                                          |
| -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![Task list, light mode](./screenshots/homepage-tasks-lightmode.PNG) | ![Task list, dark mode](./screenshots/homepage-tasks-darkmode.PNG) |

### Task actions

Tapping a task expands it to reveal Mark as Complete/Incomplete and Delete actions.

![Task actions expanded, dark mode](./screenshots/task-actions-darkmode.PNG)

### Add task

| Light mode                                                          | Dark mode                                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------- |
| ![Add task screen, light mode](./screenshots/addtask-lightmode.PNG) | ![Add task screen, dark mode](./screenshots/addtask-darkmode.PNG) |

| Date picker                                                        | Time picker                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| ![Date picker, dark mode](./screenshots/addtask-date-darkmode.PNG) | ![Time picker, dark mode](./screenshots/addtask-time-darkmode.PNG) |

## Features

- Add tasks with a title, optional description, date, and time
- Filter tasks: All, Completed, Incomplete, Today, Tomorrow, This Week, Next Week, Next Month
- Mark tasks as complete/incomplete, or delete them
- Light/dark mode toggle
- Task state persisted locally, so tasks survive an app restart

## Tech stack

- [Expo](https://expo.dev) (SDK 54) + [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native 0.81 / React 19
- [Redux Toolkit](https://redux-toolkit.js.org/) + [redux-persist](https://github.com/rt2zz/redux-persist) for state management and persistence
- [date-fns](https://date-fns.org/) for date filtering
- TypeScript

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node)
- The [Expo Go](https://expo.dev/go) app on your phone (easiest way to run it), or an iOS/Android simulator set up locally

### Install

```bash
npm install
```

### Run

```bash
npx expo start
```

This opens the Expo developer tools in your terminal/browser. From there you can:

- Scan the QR code with the Expo Go app on your phone
- Press `i` to open in the iOS simulator
- Press `a` to open in the Android emulator
- Press `w` to open in a web browser

Platform-specific shortcuts are also available directly:

```bash
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web browser
```

## Running tests

```bash
npm run test
```

Unit tests cover the core task-management logic (Redux reducer, date filtering, and date formatting) in `__tests__/`.

## Project structure

```
app/                  # Screens (Expo Router)
  index.tsx            # Home screen — task list, filters, dark mode toggle
  add-task.tsx          # Add task screen
components/
  Todo.tsx              # Single task item, with expand/complete/delete actions
redux/
  store.ts              # Redux store setup (with redux-persist)
  todoReducer.ts         # Task state slice: add/remove/toggle/setTheme
utils/
  dateFilters.ts         # Today/Tomorrow/This Week/etc. filter logic
  formatTaskDate.ts       # Human-readable date formatting for task cards
__tests__/              # Unit tests
```
