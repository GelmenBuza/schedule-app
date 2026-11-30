import {useEffect, useMemo, useState} from 'react';
import {Alert, Pressable, StyleSheet, Text, View} from 'react-native';
import {getRawScheduleData} from '@/services/scheduleService';
import ScheduleView from '@/components/ScheduleView/ScheduleView';
import {SEARCH_CONFIG, SEARCH_TYPES, SearchType} from "@/constants/config";
import ErrorCard from "@/components/ErrorCard";
import LoadingCard from "@/components/LoadingCard";
import PickerCard from "@/components/PickerCard";
import {useTheme} from "@/context/ThemeContext";
import {ThemeColors} from "@/constants/theme";


export default function SearchScreen() {
    const [searchType, setSearchType] = useState<SearchType | null>(null);
    const [retryCount, setRetryCount] = useState(0);

    const [data, setData] = useState<any[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [selectedData, setSelectedData] = useState<string | number | null>(null);
    const [activeDataId, setActiveDataId] = useState<string | null>(null);

    const config = searchType ? SEARCH_CONFIG[searchType] : null;

    const {colors, common} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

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
            <View style={common.container}>
                <View style={styles.topBar}>
                    <View>
                        <Text style={styles.topBarLabel}>{config.selectedLabel}</Text>
                        <Text style={styles.topBarTitle}>{activeItemName ?? activeDataId}</Text>
                    </View>
                    <Pressable
                        onPress={() => setActiveDataId(null)}
                        style={({pressed}) => [styles.backBtn, pressed && styles.backBtnPressed]}
                    >
                        <Text style={styles.backBtnText}>Изменить</Text>
                    </Pressable>
                </View>

                <ScheduleView endpoint={`/${searchType}/${activeDataId}`}/>
            </View>
        );
    }

    const isDisabled = selectedData === null;

    return (
        <View style={common.container}>
            {/* Плашка выбора типа расписания */}
            <View style={common.card}>
                <Text style={styles.title}>Расписание чего вы хотите посмотреть?</Text>
                <View style={common.chipsRow}>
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
                                style={[common.chip, isSelected && common.chipActive]}
                            >
                                <Text style={[common.chipText, isSelected && common.chipTextActive]}>
                                    {SEARCH_CONFIG[type].label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </View>
            </View>

            {/* Блок выбора сущности (показывается после выбора категории) */}
            {config && (
                <View style={common.card}>
                    <Text style={common.cardTitle}>{config.title}</Text>
                    <Text style={common.subtitle}>Выберите {config.accusative} из списка</Text>

                    {loading ? (
                        <LoadingCard config={config}/>
                    ) : error ? (
                        <ErrorCard error={error} setRetryCount={setRetryCount}/>
                    ) : data && data.length > 0 ? (
                        <>
                            <PickerCard selectedId={selectedData} setSelectedId={setSelectedData} config={config}
                                        data={data}/>

                            <Pressable
                                disabled={isDisabled}
                                onPress={handleOpenSchedule}
                                style={({pressed}) => [
                                    common.btn,
                                    styles.margin_16,
                                    isDisabled && common.btnDisabled,
                                    pressed && !isDisabled && common.btnPressed,
                                ]}
                            >
                                <Text style={[common.btnText, isDisabled && common.btnTextDisabled]}>
                                    Посмотреть расписание
                                </Text>
                            </Pressable>
                        </>
                    ) : (
                        <Text style={common.errorText}>Список {config.plural} пуст</Text>
                    )}
                </View>
            )}
        </View>
    );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    topBar: {
        backgroundColor: colors.backgroundElement,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: colors.borderColor,
    },
    topBarLabel: {
        fontSize: 12,
        color: colors.text,
    },
    topBarTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: colors.title,
    },
    backBtn: {
        backgroundColor: colors.btnSecondary,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
    },
    backBtnPressed: {
        backgroundColor: colors.btnSecondaryPressed,
    },
    backBtnText: {
        color: colors.btnSecondaryColor,
        fontSize: 14,
        fontWeight: '600',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.title,
        marginBottom: 14,
    },
    margin_16: {
        marginTop: 16,
    },
});