import {Colors} from "@/constants/theme";
import {StyleSheet} from 'react-native';


export const common = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#F3F4F6',
    },

    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    card: {
        backgroundColor: Colors.light.backgroundElement,
        borderRadius: 20,
        padding: 20,
        shadowColor: Colors.light.shadowColor,
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.light.title,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.light.text,
        lineHeight: 20,
        marginBottom: 16,
    },
    statusText: {
        marginTop: 12,
        fontSize: 15,
        color: Colors.light.text,
    },
    btn: {
        backgroundColor: Colors.light.btnBackground,
        borderRadius: 12,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    btnPressed: {
        backgroundColor: Colors.light.btnPressed,
    },
    btnText: {
        color: Colors.light.btnColor,
        fontSize: 15,
        fontWeight: '600',
    },
    btnDisabled: {
        backgroundColor: '#E5E7EB',
    },
    btnTextDisabled: {
        color: '#9CA3AF',
    },
    errorText: {
        color: '#DC2626',
        fontSize: 14,
        textAlign: 'center',
    },

    chipsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    chipActive: {
        backgroundColor: '#EFF6FF',
        borderColor: '#3B82F6',
    },
    chipText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#374151',
    },
    chipTextActive: {
        color: '#2563EB',
    },

});