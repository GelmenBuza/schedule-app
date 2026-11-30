import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCallback, useState } from 'react';
import { getUserData, UserData } from '@/helpers/userDataStorage';
import ScheduleView from '@/components/ScheduleView/ScheduleView';
import { useRouter, useFocusEffect } from 'expo-router';
import { styles } from "@/styles/common";

export default function HomeScreen() {
    const [saved, setSaved] = useState<UserData>({ type: null, id: null, name: null });
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useFocusEffect(
        useCallback(() => {
            const loadData = async () => {
                const userData = await getUserData();
                setSaved(userData);
                setLoading(false);
            };
            loadData();
        }, [])
    );

    const dataIsOk = Boolean(saved.type && saved.id);

    return (
        <View style={styles.container}>
            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#3B82F6" />
                    <Text style={styles.statusText}>Загрузка данных...</Text>
                </View>
            ) : dataIsOk ? (
                <ScheduleView endpoint={`/${saved.type}/${saved.id}`} />
            ) : (
                <View style={styles.emptyContainer}>
                    <View style={styles.card}>
                        <Text style={styles.title}>Расписание не выбрано</Text>
                        <Text style={styles.subtitle}>
                            Стандартные данные ещё не заданы. Вы можете выбрать расписание по умолчанию или найти его вручную.
                        </Text>

                        <View style={styles.buttonsContainer}>
                            <Pressable
                                onPress={() => router.navigate('/settings')}
                                style={({ pressed }) => [
                                    styles.btn,
                                    pressed && styles.btnPressed,
                                ]}
                            >
                                <Text style={styles.btnText}>Установить стандартные значения</Text>
                            </Pressable>

                            <Pressable
                                onPress={() => router.navigate('/search')}
                                style={({ pressed }) => [
                                    styles.btn,
                                    styles.secondaryBtn,
                                    pressed && styles.secondaryBtnPressed,
                                ]}
                            >
                                <Text style={styles.secondaryBtnText}>Использовать поиск</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            )}
        </View>
    );
}

