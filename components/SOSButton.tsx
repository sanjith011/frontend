import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Animated, Easing } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useSOSStore } from '../store/useSOSStore';
import { colors } from '../constants/theme';
import { AlertOctagon } from 'lucide-react-native';

export const SOSButton = () => {
    const { status, setStatus } = useSOSStore();
    const [isPressed, setIsPressed] = useState(false);

    // Animation Values
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const pressAnim = useRef(new Animated.Value(1)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        let pulseLoop: Animated.CompositeAnimation;
        if (status === 'IDLE') {
            pulseLoop = Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.15,
                        duration: 1500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 1500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            );
            pulseLoop.start();
        } else {
            // Reset pulse when not IDLE
            Animated.timing(pulseAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
        return () => pulseLoop?.stop();
    }, [status]);

    const handlePressIn = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        setIsPressed(true);
        setStatus('COUNTDOWN');

        // Scale down effect
        Animated.spring(pressAnim, {
            toValue: 0.92,
            useNativeDriver: true,
            speed: 20,
        }).start();

        // Start countdown progress
        Animated.timing(progressAnim, {
            toValue: 1,
            duration: 3000, // 3 seconds to trigger
            easing: Easing.linear,
            useNativeDriver: false, // width/height changes might need false, but here we can use scale or rotation if optimized
        }).start(({ finished }) => {
            if (finished) {
                // Triggered in parent/store usually, but visual feedback completes here
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        });
    };

    const handlePressOut = () => {
        setIsPressed(false);

        // Reset scale
        Animated.spring(pressAnim, {
            toValue: 1,
            useNativeDriver: true,
            speed: 20,
        }).start();

        // Cancel countdown
        if (status === 'COUNTDOWN') {
            setStatus('IDLE');
            // Reset progress immediately
            progressAnim.stopAnimation();
            progressAnim.setValue(0);
        }
    };

    return (
        <View style={styles.container}>
            {/* Pulsing Background Layers */}
            <Animated.View style={[styles.pulseLayer, { transform: [{ scale: pulseAnim }], opacity: 0.2 }]} />
            <Animated.View style={[styles.pulseLayer, { opacity: 0.1, transform: [{ scale: Animated.multiply(pulseAnim, 1.1) }] }]} />

            <Pressable
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={status !== 'IDLE' && status !== 'ERROR'}
            >
                <Animated.View style={[
                    styles.buttonContainer,
                    { transform: [{ scale: pressAnim }] }
                ]}>
                    <LinearGradient
                        colors={status === 'CONFIRMED'
                            ? [colors.primary[500], colors.primary[700]]
                            : [colors.emergency[500], colors.emergency[700]]}
                        style={styles.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        {/* Shine Effect */}
                        <View style={styles.shine} />

                        <View style={styles.content}>
                            <AlertOctagon size={72} color="white" strokeWidth={2} style={styles.iconShadow} />
                            <Text style={styles.sosText}>SOS</Text>
                            <Text style={styles.subText}>{status === 'COUNTDOWN' ? 'HOLDING...' : 'HOLD 3 SEC'}</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>
            </Pressable>

            {/* Status Feedback */}
            <View style={styles.statusContainer}>
                {status === 'COUNTDOWN' && (
                    <Text style={styles.statusText}>Keep holding to send alert...</Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 40,
    },
    pulseLayer: {
        position: 'absolute',
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: colors.emergency[500],
    },
    buttonContainer: {
        width: 220,
        height: 220,
        borderRadius: 110,
        elevation: 20,
        shadowColor: colors.emergency[600],
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
    },
    gradient: {
        width: '100%',
        height: '100%',
        borderRadius: 110,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    shine: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '50%',
        borderTopLeftRadius: 110,
        borderTopRightRadius: 110,
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    content: {
        alignItems: 'center',
    },
    iconShadow: {
        shadowColor: 'black',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    sosText: {
        color: 'white',
        fontSize: 36,
        fontWeight: '800',
        letterSpacing: 2,
        marginTop: 10,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subText: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 13,
        fontWeight: '600',
        marginTop: 4,
        letterSpacing: 1,
    },
    statusContainer: {
        height: 30,
        marginTop: 20,
    },
    statusText: {
        color: colors.neutral[600],
        fontSize: 14,
        fontWeight: '500',
    }
});

