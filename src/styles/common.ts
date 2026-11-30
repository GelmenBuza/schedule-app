import {Colors} from "@/constants/theme";
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    statusText: {
        marginTop: 12,
        fontSize: 15,
        color: Colors.light.text,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        padding: 16,
    },
    card: {
        backgroundColor: Colors.light.backgroundElement,
        borderRadius: 20,
        padding: 20,
        shadowColor: Colors.light.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.light.title,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.light.text,
        lineHeight: 20,
        marginBottom: 20,
    },
    buttonsContainer: {
        gap: 10,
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
    secondaryBtn: {
        backgroundColor: Colors.light.btnSecondary,
    },
    secondaryBtnPressed: {
        backgroundColor: Colors.light.btnSecondaryPressed,
    },
    secondaryBtnText: {
        color: Colors.light.btnSecondaryColor,
        fontSize: 15,
        fontWeight: '600',
    },


    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
        padding: 16,
        gap: 16,
    },
    scheduleWrapper: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    topBar: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    topBarLabel: {
        fontSize: 12,
        color: '#6B7280',
    },
    topBarTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111827',
    },
    backBtn: {
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
    },
    backBtnPressed: {
        backgroundColor: '#DBEAFE',
    },
    backBtnText: {
        color: '#2563EB',
        fontSize: 14,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 14,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 16,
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
    inlineCenter: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    pickerWrapper: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
    },
    picker: {
        width: '100%',
        color: '#111827',
    },
    btn: {
        backgroundColor: '#3B82F6',
        borderRadius: 12,
        height: 52,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnPressed: {
        backgroundColor: '#2563EB',
    },
    btnDisabled: {
        backgroundColor: '#E5E7EB',
    },
    btnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    btnTextDisabled: {
        color: '#9CA3AF',
    },
    statusText: {
        marginTop: 12,
        fontSize: 15,
        color: '#6B7280',
    },
    errorCard: {
        backgroundColor: '#FEF2F2',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    errorTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#991B1B',
        marginBottom: 4,
    },
    errorText: {
        color: '#DC2626',
        fontSize: 14,
        textAlign: 'center',
    },
    retryBtn: {
        marginTop: 14,
        backgroundColor: '#DC2626',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    retryBtnPressed: {
        backgroundColor: '#B91C1C',
    },
    retryBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    icon: {
        width: 20,
        height: 20,
    },
});