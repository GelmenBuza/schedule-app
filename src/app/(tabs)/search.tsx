import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Image } from 'expo-image';
import { getRawScheduleData } from '@/services/scheduleService';
import { parseGroups } from '@/utils/parseGroups';
import { parseTeachers } from '@/utils/parseTeachers';
import ScheduleView from '@/components/ScheduleView/ScheduleView';
import {SEARCH_CONFIG, SEARCH_TYPES, SearchType} from "@/constants/config";



export default function SearchScreen() {
    const [searchType, setSearchType] = useState<SearchType | null>(null);
    const [retryCount, setRetryCount] = useState(0);

    const [data, setData] = useState<any[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [selectedData, setSelectedData] = useState<string | number | null>(null);
    const [activeDataId, setActiveDataId] = useState<string | null>(null);

    const config = searchType ? SEARCH_CONFIG[searchType] : null;

    useEffect(() => {
        if (!searchType) return;

        const controller = new AbortController();

        setLoading(true);
        setError(null);

        getRawScheduleData(`/${searchType}`, controller.signal)
            .then((result) => setData(SEARCH_CONFIG[searchType].parser(result)))
            .catch((err) => {
                if (err.name === 'AbortError') return;
                setError(err.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => {
            controller.abort();
        };
    }, [searchType, retryCount]);

    const handleOpenSchedule = () => {
        if (!selectedData && config) {
            Alert.alert(
                `Выберите ${config.accusative}`,
                `Сначала выберите ${config.accusative} из списка`
            );
            return;
        }
        setActiveDataId(String(selectedData));
    };

    // Если расписание уже открыто — показываем его с кнопкой возврата к поиску
    if (activeDataId && config) {
        const activeItem = data?.find((item) => String(item.id) === activeDataId);
        const activeItemName = activeItem?.name || activeItem?.fio;

        return (
            <View style={styles.scheduleWrapper}>
                <View style={styles.topBar}>
                    <View>
                        <Text style={styles.topBarLabel}>{config.selectedLabel}</Text>
                        <Text style={styles.topBarTitle}>{activeItemName ?? activeDataId}</Text>
                    </View>
                    <Pressable
                        onPress={() => setActiveDataId(null)}
                        style={({ pressed }) => [styles.backBtn, pressed && styles.backBtnPressed]}
                    >
                        <Text style={styles.backBtnText}>Изменить</Text>
                    </Pressable>
                </View>

                <ScheduleView endpoint={`/${searchType}/${activeDataId}`} />
            </View>
        );
    }

    const isDisabled = selectedData === null;

    return (
        <View style={styles.container}>
            {/* Плашка выбора типа расписания */}
            <View style={styles.card}>
                <Text style={styles.title}>Расписание чего вы хотите посмотреть?</Text>
                <View style={styles.chipsRow}>
                    {SEARCH_TYPES.map((type) => {
                        const isSelected = searchType === type;
                        return (
                            <Pressable
                                key={type}
                                onPress={() => {
                                    if (searchType === type) return;
                                    setSearchType(type);
                                    setData(null);
                                    setSelectedData(null);
                                }}
                                style={[styles.chip, isSelected && styles.chipActive]}
                            >
                                <Text style={[styles.chipText, isSelected && styles.chipTextActive]}>
                                    {SEARCH_CONFIG[type].label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </View>

            {/* Блок выбора сущности (показывается после выбора категории) */}
            {config && (
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{config.title}</Text>
                    <Text style={styles.subtitle}>Выберите {config.accusative} из списка</Text>

                    {loading ? (
                        <View style={styles.inlineCenter}>
                            <ActivityIndicator size="large" color="#3B82F6" />
                            <Text style={styles.statusText}>Загрузка {config.plural}...</Text>
                        </View>
                    ) : error ? (
                        <View style={styles.errorCard}>
                            <Image
                                source={require('../../assets/Bug.ico')}
                                style={styles.icon}
                                contentFit="contain"
                            />
                            <Text style={styles.errorTitle}>Не удалось загрузить</Text>
                            <Text style={styles.errorText}>{error}</Text>

                            <Pressable
                                onPress={() => setRetryCount((prev) => prev + 1)}
                                style={({ pressed }) => [styles.retryBtn, pressed && styles.retryBtnPressed]}
                            >
                                <Text style={styles.retryBtnText}>Повторить</Text>
                            </Pressable>
                        </View>
                    ) : data && data.length > 0 ? (
                        <>
                            <View style={styles.pickerWrapper}>
                                <Picker
                                    selectedValue={selectedData}
                                    onValueChange={(value) => setSelectedData(value)}
                                    style={styles.picker}
                                    dropdownIconColor="#3B82F6"
                                >
                                    <Picker.Item
                                        label={`— Выберите ${config.accusative} —`}
                                        value={null}
                                        color="#9CA3AF"
                                    />
                                    {data.map((item) => (
                                        <Picker.Item
                                            label={item?.name || item?.fio}
                                            value={item.id}
                                            key={item.id}
                                            color="#111827"
                                        />
                                    ))}
                                </Picker>
                            </View>

                            <Pressable
                                disabled={isDisabled}
                                onPress={handleOpenSchedule}
                                style={({ pressed }) => [
                                    styles.btn,
                                    isDisabled && styles.btnDisabled,
                                    pressed && !isDisabled && styles.btnPressed,
                                ]}
                            >
                                <Text style={[styles.btnText, isDisabled && styles.btnTextDisabled]}>
                                    Посмотреть расписание
                                </Text>
                            </Pressable>
                        </>
                    ) : (
                        <Text style={styles.errorText}>Список {config.plural} пуст</Text>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({

});