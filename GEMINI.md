# GEMINI.md - Life Quest New Project

## Project Overview

This is a goal achievement mobile application named "Life Quest" built with React Native and Expo. The app allows users to create "Quests" (goals), break them down into smaller "Tasks", and track their progress. Upon completing a quest, the user gets a random reward and the achievement is saved as a "Badge".

The project is written in TypeScript and uses modern React features like Hooks and Context for state management.

**Key Technologies:**
- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **UI Library:** React Native Paper
- **Navigation:** React Navigation (Stack and Bottom Tabs)
- **State Management:** React Context API (`AppContext.tsx`)
- **Data Persistence:** Currently uses in-memory sample data. The plan is to integrate `AsyncStorage` for offline use.

## Building and Running

To run the application in a development environment, follow these steps:

1.  **Install Dependencies:**
    ```sh
    npm install
    ```

2.  **Start the Expo Development Server:**
    ```sh
    npx expo start
    ```
    This will open the Expo developer tools in your browser. You can then run the app on a physical device using the Expo Go app or on a simulator/emulator.

### Available Scripts

-   `npm start`: Starts the Expo dev server.
-   `npm run android`: Starts the app on a connected Android device or emulator.
-   `npm run ios`: Starts the app on an iOS simulator.
-   `npm run web`: Runs the app in a web browser.

## Development Conventions

### Project Structure

The project follows a component-based architecture with a clear separation of concerns:

-   `components/`: Reusable UI components (`QuestCard.tsx`, `TaskItem.tsx`).
-   `screens/`: Top-level screen components that are mapped to routes (`QuestListScreen.tsx`, `QuestDetailScreen.tsx`, etc.).
-   `navigation/`: Contains the React Navigation setup (`AppNavigator.tsx`), defining the app's screen flow.
-   `context/`: Holds the React Context for global state management (`AppContext.tsx`).
-   `types.ts`: Contains all shared TypeScript type and interface definitions for the application data models and navigation parameters.
-   `App.js`: The main entry point of the application, where providers (Context, UI Library) and the main navigator are set up.

### State Management

Global application state (quests, badges, rewards) is managed within `AppContext.tsx`. The `useAppContext` hook provides access to the state and dispatcher functions throughout the component tree. All state modifications (e.g., toggling a task, completing a quest) are handled by functions within the `AppProvider`.

### Typing

The project is fully typed using TypeScript. All data models (Quest, Task, etc.) and navigation parameters are defined in `types.ts` to ensure type safety across the application.
