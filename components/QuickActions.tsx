import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { Phone, MessageCircle, Share2, MapPin } from 'lucide-react-native';
import { colors, shadows } from '../constants/theme';

export const QuickActions = () => {
    const actions = [
        {
            icon: Phone,
            label: 'Call 911',
            subtitle: 'Emergency line',
            color: colors.emergency[600],
            bg: colors.emergency[50],
            borderColor: colors.emergency[100],
            onPress: () => Linking.openURL('tel:911'),
        },
        {
            icon: MessageCircle,
            label: 'Text 911',
            subtitle: 'Send SMS',
            color: colors.primary[600],
            bg: colors.primary[50],
            borderColor: colors.primary[100],
            onPress: () => Linking.openURL('sms:911'),
        },
        {
            icon: Share2,
            label: 'Share Loc',
            subtitle: 'Send location',
            color: colors.success[600],
            bg: colors.success[50],
            borderColor: colors.success[100],
            onPress: () => { },
        },
        {
            icon: MapPin,
            label: 'Hospital',
            subtitle: 'Nearby',
            color: colors.neutral[700],
            bg: colors.neutral[50],
            borderColor: colors.neutral[200],
            onPress: () => { },
        },
    ];

    return (
        <View style={styles.container}>
            {actions.map((action, index) => (
                <TouchableOpacity
                    key={index}
                    style={[styles.card, { backgroundColor: action.bg, borderColor: action.borderColor }]}
                    onPress={action.onPress}
                    activeOpacity={0.7}
                >
                    <View style={styles.iconContainer}>
                        <action.icon size={22} color={action.color} strokeWidth={2.5} />
                    </View>
                    <Text style={[styles.label, { color: action.color }]}>
                        {action.label}
                    </Text>
                    <Text style={styles.subtitle}>
                        {action.subtitle}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        paddingVertical: 20,
        paddingHorizontal: 16,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        ...shadows.sm,
    },
    iconContainer: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
        ...shadows.sm,
    },
    label: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: -0.2,
    },
    subtitle: {
        fontSize: 11,
        fontWeight: '500',
        color: colors.neutral[400],
        marginTop: 2,
    },
});
