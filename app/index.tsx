import React, { useEffect, useState } from 'react';
import { View, Text, Alert, ScrollView, RefreshControl, SafeAreaView, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import * as SMS from 'expo-sms';
import { useSOSStore } from '../store/useSOSStore';
import { useEmergencyLocation } from '../hooks/useEmergencyLocation';
import { sendSOS } from '../services/api';
import { StatusCard } from '../components/StatusCard';
import { ActionPanel } from '../components/ActionPanel';
import { AmbulanceTracker } from '../components/AmbulanceTracker';
import { EmergencyMap } from '../components/EmergencyMap';
import { QuickActions } from '../components/QuickActions';
import { SOSButton } from '../components/SOSButton';
import { colors, shadows } from '../constants/theme';
import { ShieldCheck, MapPin, Wifi, Battery } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
    const { status, setStatus, setAmbulanceData } = useSOSStore();
    const { location, errorMsg } = useEmergencyLocation();
    const [refreshing, setRefreshing] = useState(false);
    const [systemStatus, setSystemStatus] = useState({
        gps: false,
        network: true,
        battery: 85,
    });

    useEffect(() => {
        if (location) {
            setSystemStatus((prev) => ({ ...prev, gps: true }));
        }
    }, [location]);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 2000);
    }, []);

    const handleSendSOS = async () => {
        setStatus('SENDING');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

        try {
            const sosData = {
                latitude: location?.coords.latitude || 0,
                longitude: location?.coords.longitude || 0,
                timestamp: Date.now(),
            };

            const response = await sendSOS(sosData);

            if (response.success) {
                setAmbulanceData(response);
                setStatus('CONFIRMED');
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        } catch (error) {
            const isAvailable = await SMS.isAvailableAsync();
            if (isAvailable) {
                const result = await SMS.sendSMSAsync(
                    ['911'],
                    `🚨 EMERGENCY! I need immediate help. My location: https://maps.google.com/?q=${location?.coords.latitude},${location?.coords.longitude}`
                );
                if (result.result === 'sent') {
                    setStatus('CONFIRMED');
                } else {
                    setStatus('ERROR');
                }
            } else {
                setStatus('ERROR');
                Alert.alert('Critical Failure', 'Unable to send SOS.');
            }
        }
    };

    const handleCancel = () => {
        Alert.alert('Cancel SOS?', 'Are you sure you want to cancel the emergency request?', [
            { text: 'No', style: 'cancel' },
            {
                text: 'Yes, Cancel',
                style: 'destructive',
                onPress: () => {
                    setStatus('IDLE');
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                },
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style="dark" />

            {/* Premium Header */}
            <View style={styles.header}>
                <LinearGradient
                    colors={['#ffffff', colors.surface[50]]}
                    style={styles.headerGradient}
                >
                    <View style={styles.headerContent}>
                        <View>
                            <Text style={styles.appName}>SafeGuard</Text>
                            <Text style={styles.appTagline}>Personal Safety Companion</Text>
                        </View>
                        <View style={styles.statusPills}>
                            <View style={[styles.statusPill, systemStatus.gps ? styles.statusPillActive : styles.statusPillInactive]}>
                                <View style={[styles.statusDot, { backgroundColor: systemStatus.gps ? colors.success[500] : colors.emergency[500] }]} />
                                <Text style={[styles.statusPillText, { color: systemStatus.gps ? colors.success[700] : colors.emergency[700] }]}>
                                    {systemStatus.gps ? 'GPS' : 'NO GPS'}
                                </Text>
                            </View>
                        </View>
                    </View>
                </LinearGradient>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary[500]} />
                }
            >
                {/* Status Card */}
                <StatusCard />

                {/* SOS Section */}
                <View style={styles.sosSection}>
                    <SOSButton />

                    {status !== 'IDLE' && (
                        <View style={styles.actionPanelWrapper}>
                            <ActionPanel onCancel={handleCancel} onRetry={handleSendSOS} />
                        </View>
                    )}
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Quick Actions</Text>
                        <Text style={styles.sectionSubtitle}>Emergency shortcuts</Text>
                    </View>
                    <QuickActions />
                </View>

                {/* Ambulance Tracker */}
                {status === 'CONFIRMED' && (
                    <AmbulanceTracker />
                )}

                {/* Location Map */}
                {location && (
                    <View style={styles.mapSection}>
                        <View style={styles.mapHeader}>
                            <View style={styles.mapHeaderLeft}>
                                <View style={styles.mapIconContainer}>
                                    <MapPin size={16} color={colors.primary[600]} />
                                </View>
                                <Text style={styles.mapTitle}>Your Location</Text>
                            </View>
                            <View style={styles.mapLiveBadge}>
                                <View style={styles.liveDot} />
                                <Text style={styles.mapLiveText}>LIVE</Text>
                            </View>
                        </View>
                        <EmergencyMap location={location} status={status} />
                    </View>
                )}

                {/* Error Message */}
                {errorMsg && (
                    <View style={styles.errorBanner}>
                        <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.surface[50],
    },
    header: {
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
    },
    headerGradient: {
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' ? 48 : 16,
        paddingBottom: 16,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    appName: {
        fontSize: 26,
        fontWeight: '800',
        color: colors.primary[900],
        letterSpacing: -0.5,
    },
    appTagline: {
        fontSize: 13,
        color: colors.neutral[500],
        marginTop: 2,
        fontWeight: '500',
    },
    statusPills: {
        flexDirection: 'row',
        gap: 8,
    },
    statusPill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    statusPillActive: {
        backgroundColor: colors.success[50],
        borderWidth: 1,
        borderColor: colors.success[200],
    },
    statusPillInactive: {
        backgroundColor: colors.emergency[50],
        borderWidth: 1,
        borderColor: colors.emergency[200],
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
    },
    statusPillText: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 110,
        gap: 24,
    },
    sosSection: {
        alignItems: 'center',
    },
    actionPanelWrapper: {
        width: '100%',
        marginTop: 16,
    },
    section: {
        gap: 12,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.neutral[900],
        letterSpacing: -0.3,
    },
    sectionSubtitle: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.neutral[400],
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    mapSection: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.neutral[200],
        backgroundColor: 'white',
        ...shadows.md,
    },
    mapHeader: {
        padding: 16,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    mapHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    mapIconContainer: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: colors.primary[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapTitle: {
        fontWeight: '700',
        color: colors.neutral[800],
        fontSize: 15,
    },
    mapLiveBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.success[50],
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 5,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: colors.success[500],
    },
    mapLiveText: {
        fontSize: 10,
        fontWeight: '800',
        color: colors.success[700],
        letterSpacing: 0.5,
    },
    errorBanner: {
        backgroundColor: colors.emergency[50],
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.emergency[200],
    },
    errorText: {
        color: colors.emergency[700],
        fontWeight: '600',
        fontSize: 14,
    },
});
