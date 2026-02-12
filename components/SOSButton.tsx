import React, { useRef, useState } from 'react';
import { View, Text, Pressable, Animated, StyleSheet, Vibration } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSOSStore } from '../store/useSOSStore';

export const SOSButton = () => {
    const { status, setStatus } = useSOSStore();
    const [progress] = useState(new Animated.Value(0));
    const pressTimer = useRef<NodeJS.Timeout | null>(null);
    const isPressed = useRef(false);

    // 3 seconds duration for press and hold
    const PRESS_DURATION = 3000;

    const startPress = () => {
        if (status !== 'IDLE' && status !== 'ERROR') return;

        isPressed.current = true;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        Animated.timing(progress, {
            toValue: 1,
            duration: PRESS_DURATION,
            useNativeDriver: false,
        }).start(({ finished }) => {
            if (finished && isPressed.current) {
                triggerSOS();
            }
        });
    };

    const cancelPress = () => {
        if (!isPressed.current) return;

        isPressed.current = false;
        if (pressTimer.current) clearTimeout(pressTimer.current);

        Animated.timing(progress, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    };

    const triggerSOS = () => {
        isPressed.current = false;
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Vibration.vibrate([0, 500, 200, 500]); // Pattern: wait 0ms, vibrate 500ms, wait 200ms, vibrate 500ms
        setStatus('COUNTDOWN');
    };

    const widthInterpolation = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%']
    });

    return (
        <View className="items-center justify-center">
            <Pressable
                onPressIn={startPress}
                onPressOut={cancelPress}
                className={`w-64 h-64 rounded-full items-center justify-center shadow-2xl elevation-10 ${status === 'IDLE' || status === 'ERROR' ? 'bg-red-500' : 'bg-gray-400'
                    }`}
                style={({ pressed }) => [
                    { transform: [{ scale: pressed ? 0.95 : 1 }] }
                ]}
                disabled={status !== 'IDLE' && status !== 'ERROR'}
            >
                <View className="absolute bottom-0 w-full h-full rounded-full overflow-hidden bg-red-700 opacity-30">
                    <Animated.View
                        style={{
                            height: '100%',
                            width: widthInterpolation,
                            backgroundColor: 'rgba(255, 255, 255, 0.3)'
                        }}
                    />
                </View>

                <Text className="text-white text-4xl font-bold tracking-widest">
                    {status === 'IDLE' || status === 'ERROR' ? 'SOS' : '...'}
                </Text>
                <Text className="text-white text-sm mt-2 font-medium opacity-80">
                    {status === 'IDLE' || status === 'ERROR' ? 'HOLD FOR 3 SEC' : ''}
                </Text>
            </Pressable>
        </View>
    );
};
