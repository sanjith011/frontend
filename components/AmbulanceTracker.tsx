import React from 'react';
import { View, Text } from 'react-native';
import { Ambulance, Clock, Navigation } from 'lucide-react-native';
import { useSOSStore } from '../store/useSOSStore';
import { colors, shadows } from '../constants/theme';

export const AmbulanceTracker = () => {
    const { ambulanceData, status } = useSOSStore();

    if (status !== 'CONFIRMED' || !ambulanceData) return null;

    return (
        <View className="bg-primary-50 p-5 rounded-2xl border-2 border-primary-200 mt-6" style={shadows.md}>
            {/* Header */}
            <View className="flex-row items-center justify-between mb-5">
                <View className="flex-row items-center">
                    <View className="bg-primary-100 p-3 rounded-xl mr-3">
                        <Ambulance size={24} color={colors.primary[600]} />
                    </View>
                    <View>
                        <Text className="text-primary-900 text-base font-bold">Unit Dispatched</Text>
                        <Text className="text-primary-600 text-xs font-semibold">Emergency Response</Text>
                    </View>
                </View>
                <View className="bg-primary-600 px-3 py-1.5 rounded-full">
                    <Text className="text-white font-bold text-xs uppercase">En Route</Text>
                </View>
            </View>

            {/* Metrics */}
            <View className="flex-row space-x-3">
                <View className="flex-1 bg-white p-4 rounded-xl border border-primary-100">
                    <View className="flex-row items-center mb-2">
                        <Clock size={14} color={colors.primary[600]} />
                        <Text className="text-primary-600 text-xs font-bold uppercase ml-2">ETA</Text>
                    </View>
                    <Text className="text-2xl font-bold text-primary-900">
                        {ambulanceData.eta}
                        <Text className="text-sm font-medium text-neutral-500 ml-1"> min</Text>
                    </Text>
                </View>

                <View className="flex-1 bg-white p-4 rounded-xl border border-primary-100">
                    <View className="flex-row items-center mb-2">
                        <Navigation size={14} color={colors.primary[600]} />
                        <Text className="text-primary-600 text-xs font-bold uppercase ml-2">Unit ID</Text>
                    </View>
                    <Text className="text-xl font-bold text-primary-900 pt-1">{ambulanceData.ambulanceId}</Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="mt-5">
                <View className="h-2 bg-primary-100 rounded-full overflow-hidden">
                    <View className="h-full bg-primary-600 w-[60%] rounded-full" />
                </View>
                <Text className="text-primary-600 text-xs mt-2 text-right font-semibold">● Live tracking active</Text>
            </View>
        </View>
    );
};
