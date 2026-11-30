import {useEffect, useMemo, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {getRawScheduleData} from '@/services/scheduleService';
import {DaySchedule, parseLessons} from '@/utils/parseLessons';
import LessonCard from '@/components/LesionCard/LessonCard';
import LoadingCard from "@/components/LoadingCard";
import ErrorCard from "@/components/ErrorCard";
import {ThemeColors} from "@/constants/theme";
import {useTheme} from "@/context/ThemeContext";

interface ScheduleViewProps {
    endpoint: string;
}

export default function ScheduleView({endpoint}: ScheduleViewProps) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [lessons, setLessons] = useState<DaySchedule[]>([]);
    const [retryCount, setRetryCount] = useState<number>(0);

    const {colors, common} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    useEffect(() => {
        setLoading(true);
        setError(null);

        getRawScheduleData(endpoint)
            .then((result) => setLessons(parseLessons(result)))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [endpoint, retryCount]);

    if (loading) {
        return (
            <LoadingCard text={'расписания'}/>
        );
    }

    if (error) {
        return (
            <ErrorCard error={error} setRetryCount={setRetryCount}/>
        );
    }

    if (lessons.length === 0) {
        return (
            <View style={common.center}>
                <Text style={common.statusText}>Занятий не найдено</Text>
            </View>
        );
    }

    return (
        <ScrollView style={common.container} contentContainerStyle={styles.content}>
            {lessons.map((day) => (
                <View key={day.date} style={styles.dayContainer}>
                    <View style={styles.dayHeader}>
                        <Text style={styles.weekdayText}>{day.weekdayName}</Text>
                        <Text style={styles.dateText}>{day.date}</Text>
                    </View>
                    {day.lessons.map((lesson) => (
                        <LessonCard lesson={lesson} key={lesson.id}/>
                    ))}
                </View>
            ))}
        </ScrollView>
    );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    content: {
        padding: 16,
        paddingBottom: 32,
        gap: 24,
    },
    dayContainer: {
        gap: 10,
    },
    dayHeader: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        paddingHorizontal: 4,
        marginBottom: 2,
    },
    weekdayText: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.scheduleWeekDayText,
    },
    dateText: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.scheduleWeekDateText,
    },
});