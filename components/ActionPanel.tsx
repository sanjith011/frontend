import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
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
        <View style={styles.container}>
            <View style={styles.inner}>
                {status === 'COUNTDOWN' ? (
                    <View style={styles.centered}>
                        <Pressable
                            onPress={onCancel}
                            style={({ pressed }) => [
                                styles.cancelCircle,
                                pressed && styles.pressed,
                            ]}
                        >
                            <X size={48} color={colors.emergency[600]} />
                        </Pressable>
                        <Text style={styles.cancelTitle}>CANCEL REQUEST</Text>
                        <Text style={styles.cancelSubtitle}>Tap to abort countdown</Text>
                    </View>
                ) : status === 'ERROR' ? (
                    <Pressable
                        onPress={onRetry}
                        style={({ pressed }) => [
                            styles.retryButton,
                            pressed && styles.pressed,
                        ]}
                    >
                        <RotateCcw size={24} color="white" />
                        <Text style={styles.retryText}>Retry Connection</Text>
                    </Pressable>
                ) : status === 'CONFIRMED' ? (
                    <View style={styles.centered}>
                        <View style={styles.successCircle}>
                            <CheckCircle2 size={64} color={colors.success[600]} />
                        </View>
                        <Text style={styles.successTitle}>Help is coming</Text>
                        <Text style={styles.successSubtitle}>
                            Emergency services have been notified and are tracking your location.
                        </Text>

                        <Pressable
                            onPress={onCancel}
                            style={({ pressed }) => [
                                styles.cancelRequestBtn,
                                pressed && styles.cancelRequestBtnPressed,
                            ]}
                        >
                            <Text style={styles.cancelRequestText}>Cancel Request</Text>
                        </Pressable>
                    </View>
                ) : (
                    <SOSButton />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 24,
    },
    inner: {
        width: '100%',
        alignItems: 'center',
    },
    centered: {
        alignItems: 'center',
        width: '100%',
    },
    cancelCircle: {
        backgroundColor: 'white',
        borderRadius: 999,
        padding: 24,
        borderWidth: 4,
        borderColor: colors.emergency[100],
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.lg,
    },
    pressed: {
        transform: [{ scale: 0.95 }],
        opacity: 0.9,
    },
    cancelTitle: {
        color: colors.emergency[600],
        fontWeight: '700',
        fontSize: 18,
        marginTop: 24,
        letterSpacing: 1,
    },
    cancelSubtitle: {
        color: colors.neutral[400],
        fontSize: 14,
        marginTop: 4,
    },
    retryButton: {
        backgroundColor: colors.neutral[900],
        paddingHorizontal: 40,
        paddingVertical: 20,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        ...shadows.lg,
    },
    retryText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 20,
    },
    successCircle: {
        backgroundColor: colors.success[50],
        padding: 24,
        borderRadius: 999,
        marginBottom: 24,
        borderWidth: 2,
        borderColor: colors.success[200],
    },
    successTitle: {
        color: colors.neutral[900],
        fontWeight: '800',
        fontSize: 24,
        marginBottom: 8,
    },
    successSubtitle: {
        color: colors.neutral[500],
        textAlign: 'center',
        marginBottom: 32,
        paddingHorizontal: 32,
        fontSize: 15,
        lineHeight: 22,
    },
    cancelRequestBtn: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: colors.neutral[200],
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 16,
        width: '100%',
        alignItems: 'center',
    },
    cancelRequestBtnPressed: {
        backgroundColor: colors.neutral[50],
    },
    cancelRequestText: {
        color: colors.neutral[600],
        fontWeight: '600',
        fontSize: 15,
    },
});
