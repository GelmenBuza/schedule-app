import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useCallback, useMemo, useState} from 'react';
import {getUserData, UserData} from '@/helpers/userDataStorage';
import ScheduleView from '@/components/ScheduleView/ScheduleView';
import {useRouter, useFocusEffect} from 'expo-router';
import {ThemeColors} from "@/constants/theme";
import LoadingCard from "@/components/LoadingCard";
import {useTheme} from "@/context/ThemeContext";

export default function HomeScreen() {
    const [saved, setSaved] = useState<UserData>({type: null, id: null, name: null});
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const {colors, common} = useTheme()

    const styles = useMemo(() => createStyles(colors), [colors])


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
        <View style={common.container}>
            {loading ? (
                <LoadingCard text={'данных'}/>
            ) : dataIsOk ? (
                <ScheduleView endpoint={`/${saved.type}/${saved.id}`}/>
            ) : (
                <View style={styles.emptyContainer}>
                    <View style={common.card}>
                        <Text style={common.cardTitle}>Расписание не выбрано</Text>
                        <Text style={common.subtitle}>
                            Стандартные данные ещё не заданы. Вы можете выбрать расписание по умолчанию или найти его
                            вручную.
                        </Text>

                        <View style={styles.buttonsContainer}>
                            <Pressable
                                onPress={() => router.navigate('/settings')}
                                style={({pressed}) => [
                                    common.btn,
                                    pressed && common.btnPressed,
                                ]}
                            >
                                <Text style={common.btnText}>Установить стандартные значения</Text>
                            </Pressable>

                            <Pressable
                                onPress={() => router.navigate('/search')}
                                style={({pressed}) => [
                                    common.btn,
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

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 16,
    },
    buttonsContainer: {
        gap: 10,
    },
    secondaryBtn: {
        backgroundColor: colors.btnSecondary,
    },
    secondaryBtnPressed: {
        backgroundColor: colors.btnSecondaryPressed,
    },
    secondaryBtnText: {
        color: colors.btnSecondaryColor,
        fontSize: 15,
        fontWeight: '600',
    },
});
