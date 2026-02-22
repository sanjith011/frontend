import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ShieldCheck, ShieldAlert, CheckCircle, Activity } from 'lucide-react-native';
import { useSOSStore } from '../store/useSOSStore';
import { colors } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export const StatusCard = () => {
    const { status } = useSOSStore();

    const isEmergency = status !== 'IDLE' && status !== 'CONFIRMED';
    const isConfirmed = status === 'CONFIRMED';

    // Status Logic
    type StatusConfig = {
        gradientColors: [string, string, ...string[]];
        borderColor: string;
        icon: React.ReactNode;
        iconBg: string;
        title: string;
        subtitle: string;
        accent: string;
    };

    let config: StatusConfig = {
        gradientColors: ['#ffffff', '#f8fafc'],
        borderColor: colors.neutral[200],
        icon: <ShieldCheck size={32} color={colors.primary[600]} />,
        iconBg: colors.primary[50],
        title: "System Active",
        subtitle: "You are currently safe",
        accent: colors.primary[500],
    };

    if (isConfirmed) {
        config = {
            gradientColors: [colors.primary[50], colors.primary[100]],
            borderColor: colors.primary[200],
            icon: <CheckCircle size={32} color={colors.primary[600]} />,
            iconBg: 'white',
            title: "Help is on the way!",
            subtitle: "Emergency services notified • Stay calm",
            accent: colors.primary[600],
        };
    } else if (isEmergency) {
        config = {
            gradientColors: [colors.emergency[50], colors.emergency[100]],
            borderColor: colors.emergency[200],
            icon: <ShieldAlert size={32} color={colors.emergency[600]} />,
            iconBg: 'white',
            title: status === 'COUNTDOWN' ? "Initiating..." : "Emergency Active",
            subtitle: "broadcasting location data...",
            accent: colors.emergency[600],
        };
    }

    return (
        <View style={[styles.container, { borderColor: config.borderColor }]}>
            <LinearGradient
                colors={config.gradientColors}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
                    {config.icon}
                </View>

                <View style={styles.textContainer}>
                    <Text style={[styles.title, { color: config.accent }]}>
                        {config.title}
                    </Text>
                    <Text style={styles.subtitle}>
                        {config.subtitle}
                    </Text>
                </View>

                {/* Pulse Indicator for Active/Emergency states */}
                {!isConfirmed && !isEmergency && (
                    <View style={styles.activeBadge}>
                        <Activity size={14} color={colors.success[600]} />
                        <Text style={styles.activeText}>Active</Text>
                    </View>
                )}
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 24,
        borderWidth: 1,
        overflow: 'hidden',
        // Soft Shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 4,
        marginTop: 10,
    },
    gradient: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: colors.neutral[500],
        fontWeight: '500',
    },
    activeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.success[50],
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
        position: 'absolute',
        top: 16,
        right: 16,
    },
    activeText: {
        fontSize: 10,
        fontWeight: '700',
        color: colors.success[700],
        textTransform: 'uppercase',
    }
});
