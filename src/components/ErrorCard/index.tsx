import {Pressable, Text, View, StyleSheet} from "react-native";
import {Image} from "expo-image";
import {Dispatch, SetStateAction} from "react";
import {common} from "@/styles/common";

export default function ErrorCard({error, setRetryCount}: { error: string, setRetryCount: Dispatch<SetStateAction<number>>}) {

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

const styles = StyleSheet.create({
    errorCard: {
        backgroundColor: '#FEF2F2',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    errorTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#991B1B',
        marginBottom: 4,
    },
    retryBtn: {
        marginTop: 14,
        backgroundColor: '#DC2626',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    retryBtnPressed: {
        backgroundColor: '#B91C1C',
    },
    retryBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    icon: {
        width: 20,
        height: 20,
    },
})