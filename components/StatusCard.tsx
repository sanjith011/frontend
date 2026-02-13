import React from 'react';
import { View, Text } from 'react-native';
import { ShieldCheck, ShieldAlert, CheckCircle } from 'lucide-react-native';
import { useSOSStore } from '../store/useSOSStore';
import { colors, shadows } from '../constants/theme';

export const StatusCard = () => {
    const { status } = useSOSStore();

    const isEmergency = status !== 'IDLE' && status !== 'CONFIRMED';
    const isConfirmed = status === 'CONFIRMED';
    const isIdle = status === 'IDLE';

    const getConfig = () => {
        if (isConfirmed) {
            return {
                bg: 'bg-success-600',
                icon: <CheckCircle size={32} color="white" />,
                title: 'Help is Coming',
                subtitle: 'Emergency services notified • Stay calm',
                titleColor: 'text-white',
                subtitleColor: 'text-success-100',
            };
        }
        if (isEmergency) {
            return {
                bg: 'bg-emergency-600',
                icon: <ShieldAlert size={32} color="white" />,
                title: status === 'COUNTDOWN' ? 'Initiating Emergency...' : 'Contacting Services...',
                subtitle: 'Emergency protocols active',
                titleColor: 'text-white',
                subtitleColor: 'text-emergency-100',
            };
        }
        return {
            bg: 'bg-white',
            icon: <ShieldCheck size={32} color={colors.primary[600]} />,
            title: "You're Protected",
            subtitle: 'Real-time monitoring • Ready to respond',
            titleColor: 'text-neutral-900',
            subtitleColor: 'text-neutral-500',
        };
    };

    const config = getConfig();

    return (
        <View
            className={`${config.bg} p-6 rounded-3xl ${isIdle ? 'border border-neutral-200' : ''}`}
            style={!isIdle ? shadows.lg : shadows.sm}
        >
            <View className="flex-row items-center gap-4">
                <View className={`p-4 rounded-2xl ${isIdle ? 'bg-primary-50' : 'bg-white/20'}`}>{config.icon}</View>
                <View className="flex-1">
                    <Text className={`text-lg font-bold ${config.titleColor} mb-1`}>{config.title}</Text>
                    <Text className={`text-sm font-medium ${config.subtitleColor}`}>{config.subtitle}</Text>
                </View>
            </View>
        </View>
    );
};
