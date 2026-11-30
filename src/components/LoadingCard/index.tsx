import {ActivityIndicator, View, StyleSheet, Text} from "react-native";
import {SearchConfigItem} from "@/constants/config";
import {ThemeColors} from "@/constants/theme";
import {useTheme} from "@/context/ThemeContext";
import {useMemo} from "react";


export default function LoadingCard({config, text}: { config?: SearchConfigItem, text?: string }) {
    const {colors} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (

        <View style={styles.inlineCenter}>
            <ActivityIndicator size="large" color="#3B82F6"/>
            <Text style={styles.statusText}>Загрузка {config ? config.plural : text}...</Text>
        </View>

    )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    inlineCenter: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    statusText: {
        marginTop: 12,
        fontSize: 15,
        color: colors.text,
    },
})