import {parseGroups} from "@/utils/parseGroups";
import {parseTeachers} from "@/utils/parseTeachers";

export interface SearchConfigItem {
    label: string;
    selectedLabel: string;
    title: string;
    accusative: string;
    plural: string;
    parser: (data: any) => any[];
}

export type SearchType = 'groups' | 'teachers' | 'cabinets';

export const SEARCH_CONFIG: Record<SearchType, SearchConfigItem> = {
    groups: {
        label: 'Группы',
        selectedLabel: 'Выбранная группа',
        title: 'Выбор группы',
        accusative: 'группу',
        plural: 'групп',
        parser: parseGroups,
    },
    teachers: {
        label: 'Преподаватели',
        selectedLabel: 'Выбранный преподаватель',
        title: 'Выбор преподавателя',
        accusative: 'преподавателя',
        plural: 'преподавателей',
        parser: parseTeachers,
    },
    cabinets: {
        label: 'Кабинеты',
        selectedLabel: 'Выбранный кабинет',
        title: 'Выбор кабинета',
        accusative: 'кабинет',
        plural: 'кабинетов',
        parser: parseGroups,
    },
};


export const SEARCH_TYPES = Object.keys(SEARCH_CONFIG) as SearchType[];
