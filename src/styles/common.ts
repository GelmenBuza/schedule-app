import {ThemeColors} from "@/constants/theme";
import {StyleSheet} from 'react-native';

export const createCommonStyles = (colors: ThemeColors) => {

    return StyleSheet.create({
        center: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 16,
            backgroundColor: colors.background,
        },

        container: {
            flex: 1,
            backgroundColor: colors.background,
        },
        card: {
            backgroundColor: colors.backgroundElement,
            borderRadius: 20,
            padding: 20,
            shadowColor: colors.shadowColor,
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.06,
            shadowRadius: 10,
            elevation: 3,
        },
        cardTitle: {
            fontSize: 20,
            fontWeight: '700',
            color: colors.title,
            marginBottom: 6,
        },
        subtitle: {
            fontSize: 14,
            color: colors.text,
            lineHeight: 20,
            marginBottom: 16,
        },
        statusText: {
            marginTop: 12,
            fontSize: 15,
            color: colors.text,
        },
        btn: {
            backgroundColor: colors.btnBackground,
            borderRadius: 12,
            height: 50,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 16,
        },
        btnPressed: {
            backgroundColor: colors.btnPressed,
        },
        btnText: {
            color: colors.btnColor,
            fontSize: 15,
            fontWeight: '600',
        },
        btnDisabled: {
            backgroundColor: colors.btnDisabled,
        },
        btnTextDisabled: {
            color: colors.btnDisabledText,
        },
        errorText: {
            color: colors.errorText,
            fontSize: 14,
            textAlign: 'center',
        },

        chipsRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
        },
        chip: {
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 12,
            backgroundColor: colors.background,
            borderWidth: 1,
            borderColor: colors.borderColor,
        },
        chipActive: {
            backgroundColor: colors.backgroundColorActive,
            borderColor: colors.borderColorActive,
        },
        chipText: {
            fontSize: 15,
            fontWeight: '600',
            color: colors.chipText,
        },
        chipTextActive: {
            color: colors.chipTextActive,
        },

    });
}

export type CommonStyles = ReturnType<typeof createCommonStyles>;