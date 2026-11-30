import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useEffect, useMemo, useState} from 'react';
import {getUserData, updateUserData, UserData} from '@/helpers/userDataStorage';
import {getRawScheduleData} from '@/services/scheduleService';
import {SEARCH_CONFIG, SEARCH_TYPES, SearchType} from '@/constants/config';
import LoadingCard from "@/components/LoadingCard";
import ErrorCard from "@/components/ErrorCard";
import PickerCard from "@/components/PickerCard";
import {ThemeColors} from "@/constants/theme";
import {useTheme} from "@/context/ThemeContext";

export default function SettingsScreen() {
    const [isEditing, setIsEditing] = useState(false);
    const [saved, setSaved] = useState<UserData>({type: null, id: null, name: null});

    const [selectedType, setSelectedType] = useState<SearchType | null>(null);
    const [selectedId, setSelectedId] = useState<string | number | null>(null);

    const [data, setData] = useState<any[] | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState<number>(0);

    const config = selectedType ? SEARCH_CONFIG[selectedType] : null;
    const savedConfig = saved.type ? SEARCH_CONFIG[saved.type as SearchType] : null;

    const {colors, common} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    useEffect(() => {
        const loadData = async () => {
            const userData = await getUserData();
            setSaved(userData);
        };
        loadData();
    }, []);

    const loadList = async (type: SearchType) => {
        setLoading(true);
        setError(null);
        try {
            const result = await getRawScheduleData(`/${type}`);
            setData(SEARCH_CONFIG[type].parser(result));
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (selectedType) loadList(selectedType)
    }, [retryCount]);

    const startEditing = () => {
        setIsEditing(true);
        setSelectedId(saved.id);

        if (saved.type) {
            const type = saved.type as SearchType;
            setSelectedType(type);
            loadList(type);
        } else {
            setSelectedType(null);
            setData(null);
        }
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setError(null);
    };

    const saveEditing = async () => {
        if (!selectedType || !selectedId) return;

        const selectedItem = data?.find((item) => item.id === selectedId);
        const itemName = selectedItem?.name || selectedItem?.fio || String(selectedId);

        const updated = await updateUserData({
            type: selectedType,
            id: selectedId,
            name: itemName,
        });

        setSaved(updated);
        setIsEditing(false);
    };

    const handleSelectType = (type: SearchType) => {
        if (selectedType === type) return;

        setSelectedType(type);
        setSelectedId(null);
        setData(null);
        loadList(type);
    };

    const isSaveDisabled = !selectedType || !selectedId || loading;

    return (
        <View style={{...common.container, justifyContent: 'space-between',}}>
            <View style={common.card}>
                <Text style={common.cardTitle}>Расписание по умолчанию</Text>
                <Text style={common.subtitle}>
                    Будет автоматически открываться на главном экране
                </Text>

                {isEditing ? (
                    <View>
                        <View style={{...common.chipsRow, marginBottom: 16}}>
                            {SEARCH_TYPES.map((type) => {
                                const isSelected = selectedType === type;
                                return (
                                    <Pressable
                                        key={type}
                                        onPress={() => handleSelectType(type)}
                                        style={[common.chip, isSelected && common.chipActive]}
                                    >
                                        <Text
                                            style={[
                                                common.chipText,
                                                isSelected && common.chipTextActive,
                                            ]}
                                        >
                                            {SEARCH_CONFIG[type].label}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </View>

                        {config && (
                            <View style={styles.margin_16}>
                                {loading ? (
                                    <LoadingCard config={config}/>
                                ) : error ? (
                                    <ErrorCard error={error} setRetryCount={setRetryCount}/>
                                ) : data && data.length > 0 ? (
                                    <PickerCard selectedId={selectedId} setSelectedId={setSelectedId} config={config}
                                                data={data}/>
                                ) : (
                                    <Text style={common.errorText}>
                                        Список {config.plural} пуст
                                    </Text>
                                )}
                            </View>
                        )}

                        <View style={styles.actionsRow}>
                            <Pressable
                                onPress={cancelEditing}
                                style={({pressed}) => [
                                    common.btn,
                                    styles.cancelBtn,
                                    pressed && styles.cancelBtnPressed,
                                ]}
                            >
                                <Text style={styles.cancelBtnText}>Отмена</Text>
                            </Pressable>

                            <Pressable
                                disabled={isSaveDisabled}
                                onPress={saveEditing}
                                style={({pressed}) => [
                                    common.btn,
                                    styles.saveBtn,
                                    isSaveDisabled && common.btnDisabled,
                                    pressed && !isSaveDisabled && common.btnPressed,
                                ]}
                            >
                                <Text
                                    style={[
                                        common.btnText,
                                        isSaveDisabled && common.btnTextDisabled,
                                    ]}
                                >
                                    Сохранить
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                ) : (
                    <View>
                        {savedConfig && saved.name ? (
                            <View style={styles.savedBox}>
                                <Text style={styles.savedLabel}>{savedConfig.selectedLabel}</Text>
                                <Text style={styles.savedValue}>{saved.name}</Text>
                            </View>
                        ) : (
                            <View style={styles.savedBox}>
                                <Text style={styles.emptyText}>Ничего не выбрано</Text>
                            </View>
                        )}

                        <Pressable
                            onPress={startEditing}
                            style={({pressed}) => [common.btn, pressed && common.btnPressed]}
                        >
                            <Text style={common.btnText}>
                                {saved.id ? 'Изменить' : 'Выбрать'}
                            </Text>
                        </Pressable>
                    </View>
                )}
            </View>

            <Text style={styles.footer}>By: Gelmen_</Text>
        </View>
    );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    savedBox: {
        backgroundColor: colors.savedBackground,
        borderWidth: 1,
        borderColor: colors.borderColor,
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
    },
    savedLabel: {
        fontSize: 12,
        color: colors.text,
        marginBottom: 2,
    },
    savedValue: {
        fontSize: 17,
        fontWeight: '700',
        color: colors.title,
    },
    emptyText: {
        fontSize: 15,
        color: colors.emptyText,
    },
    margin_16: {
        marginBottom: 16,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    saveBtn: {
        flex: 1,
    },
    cancelBtn: {
        flex: 1,
        backgroundColor: colors.cancelBtnBackground,
        borderWidth: 1,
        borderColor: colors.borderColor,
    },
    cancelBtnPressed: {
        backgroundColor: colors.cancelBtnBackgroundPressed,
    },
    cancelBtnText: {
        color: colors.cancelBtnColor,
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        textAlign: 'center',
        fontSize: 13,
        color: colors.footerText,
        paddingBottom: 4,
    },
});