/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import {Platform} from 'react-native';


const light = {
    title: '#111827',
    text: '#6B7280',
    errorText: '#DC2626',
    chipText: '#374151',
    chipTextActive: '#2563EB',
    emptyText: '#9CA3AF',

    background: '#F3F4F6',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E0E1E6',
    shadowColor: '#000000',
    backgroundColorActive: '#EFF6FF',

    borderColor: '#E5E7EB',
    borderColorActive: '#3B82F6',

    btnBackground: '#3B82F6',
    btnPressed: '#2563EB',
    btnColor: '#FFFFFF',

    btnSecondary: '#EFF6FF',
    btnSecondaryPressed: '#DBEAFE',
    btnSecondaryColor: '#2563EB',
    btnDisabled: '#E5E7EB',
    btnDisabledText: '#9CA3AF',

    cancelBtnBackground: '#F3F4F6',
    cancelBtnBackgroundPressed: '#E5E7EB',
    cancelBtnColor: '#374151',

    footerText: '#9CA3AF',

    savedBackground: '#F9FAFB',

    pickerBackground: '#F9FAFB',
    pickerBorder: '#E5E7EB',
    pickerText: '#111827',

    errorBackground: '#FEF2F2',
    errorBorder: '#FECACA',
    errorTitle: '#991B1B',

    retryBtnBackground: '#DC2626',
    retryBtnBackgroundPressed: '#B91C1C',
    retryBtnColor: '#FFFFFF',

    scheduleWeekDayText: '#111827',
    scheduleWeekDateText: '#6B7280',

    divider: '#3B82F6',

    subjectColor: '#1F2937',

    badgeBackground: '#EFF6FF',
    badgeText: '#2563EB',
    badgeBackgroundAsync: '#FEF3C7',
    badgeTextAsync: '#D97706',
}

export type ThemeColors = Record<keyof typeof light, string>;

const dark: ThemeColors = {
    title: '#F9FAFB',
    text: '#9CA3AF',
    errorText: '#F87171',
    chipText: '#D1D5DB',
    chipTextActive: '#60A5FA',
    emptyText: '#6B7280',

    background: '#111827',
    backgroundElement: '#1F2937',
    backgroundSelected: '#374151',
    shadowColor: '#000000',
    backgroundColorActive: '#1E3A5F',

    borderColor: '#374151',
    borderColorActive: '#3B82F6',

    btnBackground: '#3B82F6',
    btnPressed: '#2563EB',
    btnColor: '#FFFFFF',

    btnSecondary: '#1E3A5F',
    btnSecondaryPressed: '#1E40AF',
    btnSecondaryColor: '#93C5FD',
    btnDisabled: '#374151',
    btnDisabledText: '#6B7280',

    cancelBtnBackground: '#374151',
    cancelBtnBackgroundPressed: '#4B5563',
    cancelBtnColor: '#E5E7EB',

    footerText: '#6B7280',

    savedBackground: '#111827',

    pickerBackground: '#111827',
    pickerBorder: '#374151',
    pickerText: '#F9FAFB',

    errorBackground: '#3B1818',
    errorBorder: '#7F1D1D',
    errorTitle: '#FCA5A5',

    retryBtnBackground: '#DC2626',
    retryBtnBackgroundPressed: '#B91C1C',
    retryBtnColor: '#FFFFFF',

    scheduleWeekDayText: '#F9FAFB',
    scheduleWeekDateText: '#9CA3AF',

    divider: '#3B82F6',

    subjectColor: '#F3F4F6',

    badgeBackground: '#1E3A5F',
    badgeText: '#93C5FD',
    badgeBackgroundAsync: '#451A03',
    badgeTextAsync: '#FBBF24',
}

export const Colors = {light: light, dark}

export type ThemeColor = keyof ThemeColors;

export const Fonts = Platform.select({
    ios: {
        /** iOS `UIFontDescriptorSystemDesignDefault` */
        sans: 'system-ui',
        /** iOS `UIFontDescriptorSystemDesignSerif` */
        serif: 'ui-serif',
        /** iOS `UIFontDescriptorSystemDesignRounded` */
        rounded: 'ui-rounded',
        /** iOS `UIFontDescriptorSystemDesignMonospaced` */
        mono: 'ui-monospace',
    },
    default: {
        sans: 'normal',
        serif: 'serif',
        rounded: 'normal',
        mono: 'monospace',
    },
    web: {
        sans: 'var(--font-display)',
        serif: 'var(--font-serif)',
        rounded: 'var(--font-rounded)',
        mono: 'var(--font-mono)',
    },
});

export const Spacing = {
    half: 2,
    one: 4,
    two: 8,
    three: 16,
    four: 24,
    five: 32,
    six: 64,
} as const;

export const BottomTabInset = Platform.select({ios: 50, android: 80}) ?? 0;
export const MaxContentWidth = 800;
