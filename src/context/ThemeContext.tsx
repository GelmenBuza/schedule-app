import {Colors, ThemeColors} from "@/constants/theme";
import {createContext, ReactNode, useContext, useEffect, useMemo, useState} from "react";
import {Appearance, Platform, useColorScheme} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {CommonStyles, createCommonStyles} from "@/styles/common";

export type ThemeMode = 'system' | 'light' | 'dark';

const THEME_STORAGE_KEY = 'appThemeMode';

interface ThemeContextValue {
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    isDark: boolean;
    colors: ThemeColors;
    common: CommonStyles;
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({children}: { children: ReactNode }) {
    const systemScheme = useColorScheme();
    const [themeMode, setThemeModeState] = useState<ThemeMode>('system');

    useEffect(() => {
        AsyncStorage.getItem(THEME_STORAGE_KEY)
            .then((saved) => {
                if (saved === 'light' || saved === 'dark' || saved === 'system') {
                    setThemeModeState(themeMode);
                }
            })
            .catch((err) => {
                console.error('Ошибка чтения темы: ', err)
            })
    }, []);

    useEffect(() => {
        if (Platform.OS !== 'web') {
            Appearance.setColorScheme(themeMode === 'system' ? "unspecified" : themeMode);
        }
    }, [themeMode])

    const setThemeMode = (mode: ThemeMode) => {
        setThemeMode(mode);
        AsyncStorage.setItem(THEME_STORAGE_KEY, mode).catch((err) => console.error('Ошибка чтения темы: ', err));

    }
    const isDark = themeMode === 'dark' || (themeMode === 'system' && systemScheme === 'dark');

    const colors = isDark ? Colors.dark : Colors.light

    const common = useMemo(() => createCommonStyles(colors), [colors])

    return (
        <ThemeContext.Provider value={{themeMode, setThemeMode, isDark, colors, common}}>
            {children}
        </ThemeContext.Provider>

    )
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme должен использоваться внутри ThemeProvider')
    }
    return context;
}