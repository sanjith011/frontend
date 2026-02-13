import React, { useEffect, useState } from 'react';
import { View, Text, Alert, ScrollView, RefreshControl, SafeAreaView, Animated } from 'react-native';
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
import { colors, shadows } from '../constants/theme';
import { Home, History, User, ShieldCheck, Activity, Battery, Signal, Wifi } from 'lucide-react-native';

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
            // Fallback to SMS
            const isAvailable = await SMS.isAvailableAsync();
            if (isAvailable) {
                const result = await SMS.sendSMSAsync(
                    ['911'],
                    `🚨 EMERGENCY! I need immediate help. My location: https://maps.google.com/?q=${location?.coords.latitude},${location?.coords.longitude}`
                );
                if (result.result === 'sent') {
                    setStatus('CONFIRMED');
                    Alert.alert(
                        'SOS Sent via SMS',
                        'Internet connection failed, but emergency SMS was sent successfully.',
                        [{ text: 'OK' }]
                    );
                } else {
                    setStatus('ERROR');
                }
            } else {
                setStatus('ERROR');
                Alert.alert(
                    'Critical Failure',
                    'Unable to send SOS. Please call emergency services immediately.',
                    [{ text: 'CALL 911', onPress: () => console.log('Call 911') }]
                );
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
        <SafeAreaView className="flex-1 bg-white">
            <StatusBar style="dark" />

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: 60 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary[500]} />
                }
            >
                {/* Header with glass effect */}
                <View className="px-6 pt-3 pb-4 bg-white/80 backdrop-blur-lg border-b border-neutral-200/50">
                    <View className="flex-row items-center justify-between">
                        <View>
                            <Text className="text-neutral-900 text-3xl font-bold">SafeGuard</Text>
                            <Text className="text-neutral-500 text-sm mt-1">Emergency Response</Text>
                        </View>

                        {/* Compact Status Pills */}
                        <View className="flex-row gap-2">
                            <View
                                className={`px-3 py-1.5 rounded-full ${systemStatus.gps ? 'bg-success-50' : 'bg-neutral-100'
                                    }`}
                            >
                                <Text
                                    className={`text-xs font-bold ${systemStatus.gps ? 'text-success-700' : 'text-neutral-500'
                                        }`}
                                >
                                    {systemStatus.gps ? '📍 GPS' : '⚠️ GPS'}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Main Content */}
                <View className="px-6 gap-8">
                    {/* Status Card */}
                    <StatusCard />

                    {/* Hero SOS Section */}
                    <View className="items-center">
                        <View className="mb-6 items-center px-4">
                            <Text className="text-neutral-900 text-xl font-bold text-center mb-2">
                                Emergency Assistance
                            </Text>
                            <Text className="text-neutral-500 text-sm text-center leading-5">
                                Hold the button for 3 seconds to alert emergency services with your location
                            </Text>
                        </View>

                        <ActionPanel onCancel={handleCancel} onRetry={handleSendSOS} />
                    </View>

                    {/* Quick Actions */}
                    <View>
                        <Text className="text-neutral-900 text-base font-bold mb-4">Quick Actions</Text>
                        <QuickActions />
                    </View>

                    {/* Ambulance Tracker */}
                    <AmbulanceTracker />

                    {/* Location Map */}
                    {location && (
                        <View>
                            <View className="flex-row items-center justify-between mb-4">
                                <Text className="text-neutral-900 text-base font-bold">Current Location</Text>
                                <View className="flex-row items-center gap-2">
                                    <View
                                        className={`w-2 h-2 rounded-full ${location ? 'bg-success-500' : 'bg-yellow-500'
                                            }`}
                                    />
                                    <Text className="text-neutral-600 text-xs font-semibold">
                                        {location ? 'Tracking Active' : 'Locating...'}
                                    </Text>
                                </View>
                            </View>
                            <EmergencyMap location={location} status={status} />
                        </View>
                    )}

                    {/* Error Message */}
                    {errorMsg && (
                        <View className="bg-emergency-50 px-5 py-4 rounded-2xl border border-emergency-200">
                            <Text className="text-emergency-700 font-semibold text-sm">⚠️ {errorMsg}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
