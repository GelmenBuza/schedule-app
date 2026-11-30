import {ActivityIndicator, View, StyleSheet, Text} from "react-native";
import {SearchConfigItem} from "@/constants/config";


export default function LoadingCard({config, text}: { config?: SearchConfigItem, text?: string }) {
    return (

        <View style={styles.inlineCenter}>
            <ActivityIndicator size="large" color="#3B82F6"/>
            <Text style={styles.statusText}>Загрузка {config ? config.plural : text}...</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    inlineCenter: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    statusText: {
        marginTop: 12,
        fontSize: 15,
        color: '#6B7280',
    },
})