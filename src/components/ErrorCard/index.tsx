import {Pressable, Text, View, StyleSheet} from "react-native";
import {Image} from "expo-image";
import {Dispatch, SetStateAction, useMemo} from "react";
import {ThemeColors} from "@/constants/theme";
import {useTheme} from "@/context/ThemeContext";

export default function ErrorCard({error, setRetryCount}: {
    error: string,
    setRetryCount: Dispatch<SetStateAction<number>>
}) {

    const {colors, common} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (

        <View style={common.card}>
            <Image
                source={require('../../assets/Bug.ico')}
                style={styles.icon}
                contentFit="contain"
            />
            <Text style={styles.errorTitle}>Не удалось загрузить</Text>
            <Text style={common.errorText}>{error}</Text>

            <Pressable
                onPress={() => setRetryCount((prev) => prev + 1)}
                style={({pressed}) => [styles.retryBtn, pressed && styles.retryBtnPressed]}
            >
                <Text style={styles.retryBtnText}>Повторить</Text>
            </Pressable>
        </View>
    )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    errorCard: {
        backgroundColor: colors.errorBackground,
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.errorBorder,
    },
    errorTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: colors.errorTitle,
        marginBottom: 4,
    },
    retryBtn: {
        marginTop: 14,
        backgroundColor: colors.retryBtnBackground,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    retryBtnPressed: {
        backgroundColor: colors.retryBtnBackgroundPressed,
    },
    retryBtnText: {
        color: colors.retryBtnColor
        ,
        fontSize: 14,
        fontWeight: '600',
    },
    icon: {
        width: 20,
        height: 20,
    },
})