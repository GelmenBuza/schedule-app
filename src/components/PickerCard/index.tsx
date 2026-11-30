import {View, StyleSheet} from "react-native";
import {Picker} from "@react-native-picker/picker";
import {Dispatch, SetStateAction} from "react";
import {SearchConfigItem} from "@/constants/config";

export default function PickerCard({selectedId, setSelectedId, config, data}: {
    selectedId: string | number | null,
    setSelectedId: Dispatch<SetStateAction<string | number | null>>,
    config: SearchConfigItem,
    data: any[],
}) {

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

const styles = StyleSheet.create({
    pickerWrapper: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        overflow: 'hidden',
    },
    picker: {
        width: '100%',
        color: '#111827',
    },

})