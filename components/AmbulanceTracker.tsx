import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ambulance, Clock, Navigation } from 'lucide-react-native';
import { useSOSStore } from '../store/useSOSStore';
import { colors, shadows } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export const AmbulanceTracker = () => {
    const { ambulanceData, status } = useSOSStore();

    if (status !== 'CONFIRMED' || !ambulanceData) return null;

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[colors.primary[50], colors.primary[100]]}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <View style={styles.iconContainer}>
                            <Ambulance size={22} color={colors.primary[600]} />
                        </View>
                        <View>
                            <Text style={styles.headerTitle}>Unit Dispatched</Text>
                            <Text style={styles.headerSubtitle}>Emergency Response</Text>
                        </View>
                    </View>
                    <View style={styles.enRouteBadge}>
                        <View style={styles.enRouteDot} />
                        <Text style={styles.enRouteText}>EN ROUTE</Text>
                    </View>
                </View>

                {/* Metrics */}
                <View style={styles.metricsRow}>
                    <View style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <Clock size={14} color={colors.primary[600]} />
                            <Text style={styles.metricLabel}>ETA</Text>
                        </View>
                        <View style={styles.metricValueRow}>
                            <Text style={styles.metricValue}>{ambulanceData.eta}</Text>
                            <Text style={styles.metricUnit}> min</Text>
                        </View>
                    </View>

                    <View style={styles.metricCard}>
                        <View style={styles.metricHeader}>
                            <Navigation size={14} color={colors.primary[600]} />
                            <Text style={styles.metricLabel}>UNIT ID</Text>
                        </View>
                        <Text style={styles.metricValueSmall}>{ambulanceData.ambulanceId}</Text>
                    </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressSection}>
                    <View style={styles.progressTrack}>
                        <View style={styles.progressFill} />
                    </View>
                    <View style={styles.progressFooter}>
                        <View style={styles.liveIndicator}>
                            <View style={styles.liveIndicatorDot} />
                            <Text style={styles.liveText}>Live tracking active</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: colors.primary[200],
        ...shadows.md,
    },
    gradient: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 14,
        marginRight: 12,
        ...shadows.sm,
    },
    headerTitle: {
        color: colors.primary[900],
        fontSize: 16,
        fontWeight: '700',
    },
    headerSubtitle: {
        color: colors.primary[600],
        fontSize: 12,
        fontWeight: '600',
        marginTop: 1,
    },
    enRouteBadge: {
        backgroundColor: colors.primary[600],
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    enRouteDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'white',
    },
    enRouteText: {
        color: 'white',
        fontWeight: '800',
        fontSize: 11,
        letterSpacing: 0.5,
    },
    metricsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    metricCard: {
        flex: 1,
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.primary[100],
    },
    metricHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 6,
    },
    metricLabel: {
        color: colors.primary[600],
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    metricValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    metricValue: {
        fontSize: 28,
        fontWeight: '800',
        color: colors.primary[900],
    },
    metricUnit: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.neutral[500],
    },
    metricValueSmall: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.primary[900],
    },
    progressSection: {
        marginTop: 20,
    },
    progressTrack: {
        height: 6,
        backgroundColor: colors.primary[100],
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        width: '60%',
        backgroundColor: colors.primary[600],
        borderRadius: 3,
    },
    progressFooter: {
        marginTop: 10,
        alignItems: 'flex-end',
    },
    liveIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    liveIndicatorDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.primary[600],
    },
    liveText: {
        color: colors.primary[600],
        fontSize: 12,
        fontWeight: '600',
    },
});
