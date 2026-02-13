import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { Phone, MessageCircle, Share2, MapPin } from 'lucide-react-native';
import { colors, shadows } from '../constants/theme';

export const QuickActions = () => {
    const handleCall = () => {
        Linking.openURL('tel:911');
    };

    const handleMessage = () => {
        Linking.openURL('sms:911');
    };

    const handleShare = () => {
        // Share location logic
    };

    const handleDirections = () => {
        // Open maps to nearest hospital
    };

    const actions = [
        {
            icon: Phone,
            label: 'Call 911',
            color: colors.emergency[600],
            bg: colors.emergency[50],
            onPress: handleCall,
        },
        {
            icon: MessageCircle,
            label: 'Text 911',
            color: colors.primary[600],
            bg: colors.primary[50],
            onPress: handleMessage,
        },
        {
            icon: Share2,
            label: 'Share Location',
            color: colors.success[600],
            bg: colors.success[50],
            onPress: handleShare,
        },
        {
            icon: MapPin,
            label: 'Hospital',
            color: colors.neutral[700],
            bg: colors.neutral[100],
            onPress: handleDirections,
        },
    ];

    return (
        <View className="flex-row flex-wrap gap-3">
            {actions.map((action, index) => (
                <TouchableOpacity
                    key={index}
                    className="w-[48%] p-5 rounded-2xl items-center border border-white/10 active:scale-95 transition"
                    style={[{ backgroundColor: action.bg }, shadows.md]}
                    onPress={action.onPress}
                    activeOpacity={0.7}
                >
                    <View className="w-12 h-12 rounded-xl bg-white items-center justify-center mb-3" style={shadows.sm}>
                        <action.icon size={22} color={action.color} strokeWidth={2.5} />
                    </View>
                    <Text className="text-sm font-bold text-center" style={{ color: action.color }}>
                        {action.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};
