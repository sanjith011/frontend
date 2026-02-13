import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSOSStore } from '../store/useSOSStore';
import { colors, shadows } from '../constants/theme';
import { AlertOctagon } from 'lucide-react-native';

export const SOSButton = () => {
    const { status, setStatus } = useSOSStore();
    const [isPressed, setIsPressed] = useState(false);
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        let pulseLoop: Animated.CompositeAnimation;
        if (status === 'IDLE') {
            pulseLoop = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.2,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ])
            );
            pulseLoop.start();
        } else {
            pulseAnim.setValue(1);
        }
        return () => pulseLoop?.stop();
    }, [status]);

    const handlePressIn = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setIsPressed(true);
        setStatus('COUNTDOWN');
    };

    const handlePressOut = () => {
        setIsPressed(false);
        if (status === 'COUNTDOWN') {
            setStatus('IDLE');
        }
    };

    return (
        <View style={styles.container}>
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                <Pressable
                    onPressIn={handlePressIn}
                    onPressOut={handlePressOut}
                    disabled={status !== 'IDLE' && status !== 'ERROR'}
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <View style={styles.glow1} />
                    <View style={styles.glow2} />

                    <View style={styles.buttonInner}>
                        <AlertOctagon size={64} color="white" strokeWidth={2.5} />
                        <Text style={styles.sosText}>SOS</Text>
                        <Text style={styles.helpText}>HOLD FOR 3 SEC</Text>
                    </View>
                </Pressable>
            </Animated.View>

            {status === 'COUNTDOWN' && (
                <View style={styles.countdownBadge}>
                    <Text style={styles.countdownText}>⏱ Keep holding...</Text>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    button: {
        width: 224,
        height: 224,
        borderRadius: 112,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.emergency[600],
        position: 'relative',
        shadowColor: colors.emergency[600],
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 24,
        elevation: 12,
    },
    buttonPressed: {
        transform: [{ scale: 0.95 }],
    },
    glow1: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: 112,
        backgroundColor: colors.emergency[600],
        opacity: 0.1,
        transform: [{ scale: 1.4 }],
    },
    glow2: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: 112,
        backgroundColor: colors.emergency[600],
        opacity: 0.15,
        transform: [{ scale: 1.2 }],
    },
    buttonInner: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    sosText: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 16,
        letterSpacing: 2,
    },
    helpText: {
        color: colors.emergency[100],
        fontSize: 12,
        fontWeight: '600',
        marginTop: 4,
    },
    countdownBadge: {
        marginTop: 24,
        backgroundColor: colors.emergency[50],
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 999,
    },
    countdownText: {
        color: colors.emergency[700],
        fontWeight: 'bold',
        fontSize: 14,
    },
});

