import {View, StyleSheet} from "react-native";
import {Picker} from "@react-native-picker/picker";
import {Dispatch, SetStateAction, useMemo} from "react";
import {SearchConfigItem} from "@/constants/config";
import {ThemeColors} from "@/constants/theme";
import {useTheme} from "@/context/ThemeContext";

export default function PickerCard({selectedId, setSelectedId, config, data}: {
    selectedId: string | number | null,
    setSelectedId: Dispatch<SetStateAction<string | number | null>>,
    config: SearchConfigItem,
    data: any[],
}) {

    const {colors} = useTheme()
    const styles = useMemo(() => createStyles(colors), [colors])

    return (
        <View style={styles.pickerWrapper}>
            <Picker
                selectedValue={selectedId}
                onValueChange={(val) => setSelectedId(val)}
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
                        label={item.name || item.fio}
                        value={item.id}
                        key={item.id}
                        color="#111827"
                    />
                ))}
            </Picker>
        </View>
    )
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
    pickerWrapper: {
        backgroundColor: colors.pickerBackground,
        borderWidth: 1,
        borderColor: colors.pickerBorder,
        borderRadius: 12,
        overflow: 'hidden',
    },
    picker: {
        width: '100%',
        color: colors.pickerText,
    },

})