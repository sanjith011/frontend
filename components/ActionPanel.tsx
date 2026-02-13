import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { SOSButton } from './SOSButton';
import { useSOSStore } from '../store/useSOSStore';
import { RotateCcw, X, CheckCircle2 } from 'lucide-react-native';
import { colors, shadows } from '../constants/theme';

interface ActionPanelProps {
    onCancel: () => void;
    onRetry: () => void;
}

export const ActionPanel = ({ onCancel, onRetry }: ActionPanelProps) => {
    const { status } = useSOSStore();

    return (
        <View className="items-center justify-center py-6">
            <View className="mb-4 w-full items-center">
                {status === 'COUNTDOWN' ? (
                    <View className="items-center w-full">
                        <Pressable
                            onPress={onCancel}
                            className="bg-white rounded-full p-6 border-4 border-emergency-100 items-center justify-center active:scale-95 transition"
                            style={shadows.lg}
                        >
                            <X size={48} color={colors.emergency[600]} />
                        </Pressable>
                        <Text className="text-emergency-600 font-bold text-lg mt-6 tracking-wide">CANCEL REQUEST</Text>
                        <Text className="text-neutral-400 text-sm mt-1">Tap to abort countdown</Text>
                    </View>
                ) : status === 'ERROR' ? (
                    <Pressable
                        onPress={onRetry}
                        className="bg-neutral-900 px-10 py-5 rounded-2xl flex-row items-center gap-4 active:scale-95 transition"
                        style={shadows.lg}
                    >
                        <RotateCcw size={24} color="white" />
                        <Text className="text-white font-bold text-xl">Retry Connection</Text>
                    </Pressable>
                ) : status === 'CONFIRMED' ? (
                    <View className="items-center w-full">
                        <View className="bg-success-50 p-6 rounded-full mb-6">
                            <CheckCircle2 size={64} color={colors.success[600]} />
                        </View>
                        <Text className="text-neutral-900 font-bold text-2xl mb-2">Help is coming</Text>
                        <Text className="text-neutral-500 text-center mb-8 px-8">
                            Emergency services have been notified and are tracking your location.
                        </Text>

                        <Pressable
                            onPress={onCancel}
                            className="bg-white border border-neutral-200 px-8 py-4 rounded-xl active:bg-neutral-50 w-full items-center transition"
                        >
                            <Text className="text-neutral-600 font-semibold">Cancel Request</Text>
                        </Pressable>
                    </View>
                ) : (
                    <SOSButton />
                )}
            </View>
        </View>
    );
};
