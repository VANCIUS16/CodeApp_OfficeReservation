import type { Theme } from "@fluentui/react-components";
import { createContext } from "react";

export interface ThemeContextType {
    isDarkMode: boolean;
    toggleTheme: () => void;
    theme: Theme
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)