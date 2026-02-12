import React, { useEffect, useState } from 'react';
import { View, Text, Alert, ActivityIndicator, Vibration, Pressable } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import * as SMS from 'expo-sms';

import { useSOSStore } from '../store/useSOSStore';
import { useEmergencyLocation } from '../hooks/useEmergencyLocation';
import { SOSButton } from '../components/SOSButton';
import { sendSOS } from '../services/api';

export default function HomeScreen() {
    const { status, setStatus, setAmbulanceData, ambulanceData } = useSOSStore();
    const { location, errorMsg } = useEmergencyLocation();
    const [countdown, setCountdown] = useState(5);

    // Countdown Logic
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (status === 'COUNTDOWN') {
            if (countdown > 0) {
                timer = setTimeout(() => {
                    setCountdown((prev) => prev - 1);
                    Haptics.selectionAsync(); // Haptic tick every second
                }, 1000);
            } else {
                // Countdown finished, send SOS
                handleSendSOS();
            }
        } else {
            setCountdown(5); // Reset countdown
        }
        return () => clearTimeout(timer);
    }, [status, countdown]);

    const handleSendSOS = async () => {
        setStatus('SENDING');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

        try {
            // Prepare data
            const sosData = {
                latitude: location?.coords.latitude || 0,
                longitude: location?.coords.longitude || 0,
                timestamp: Date.now(),
            };

            // Fallback if no location
            if (!location) {
                Alert.alert("Warning", "Sending SOS without precise location.");
            }

            const response = await sendSOS(sosData);

            if (response.success) {
                setAmbulanceData(response);
                setStatus('CONFIRMED');
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                Vibration.vibrate([0, 200, 100, 200]);
            }
        } catch (error) {
            // API Failed
            console.log("API Failed, attempting SMS fallback...");
            // Fallback to SMS
            const isAvailable = await SMS.isAvailableAsync();
            if (isAvailable) {
                const { result } = await SMS.sendSMSAsync(
                    ['911'], // Replace with actual emergency number or contact
                    `EMERGENCY! I need help. My location: https://maps.google.com/?q=${location?.coords.latitude},${location?.coords.longitude}`
                );

                if (result === 'sent') {
                    setStatus('CONFIRMED'); // Treat SMS sent as confirmed for now
                    Alert.alert("SOS Sent via SMS", "Internet failed, but SMS was sent.");
                } else {
                    setStatus('ERROR');
                }
            } else {
                setStatus('ERROR');
                Alert.alert("Critical Failure", "Could not send SOS via Internet or SMS.");
            }
        }
    };

    const handleCancel = () => {
        setStatus('IDLE');
        setCountdown(5);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const handleRetry = () => {
        handleSendSOS();
    };

    return (
        <View className="flex-1 bg-white relative">
            <StatusBar style="dark" />

            {/* Map Background for Confirmed State */}
            {(status === 'CONFIRMED' || status === 'SENDING' || status === 'IDLE') && location && (
                <View className="absolute top-0 left-0 w-full h-full opacity-20">
                    <MapView
                        style={{ flex: 1 }}
                        provider={PROVIDER_GOOGLE}
                        region={{
                            latitude: location.coords.latitude,
                            longitude: location.coords.longitude,
                            latitudeDelta: 0.01,
                            longitudeDelta: 0.01,
                        }}
                        showsUserLocation
                        scrollEnabled={false}
                        zoomEnabled={false}
                    />
                </View>
            )}

            {/* Main Content Overlay */}
            <View className="flex-1 items-center justify-center p-6 space-y-8">

                {/* Header Message based on Status */}
                <View className="items-center">
                    {status === 'IDLE' && (
                        <Text className="text-3xl font-bold text-gray-800 text-center">
                            EMERGENCY HELP
                        </Text>
                    )}

                    {status === 'COUNTDOWN' && (
                        <View className="items-center">
                            <Text className="text-red-600 text-6xl font-black">{countdown}</Text>
                            <Text className="text-gray-600 text-lg mt-2 font-bold">SENDING SOS...</Text>
                            <Text className="text-gray-500 text-sm">Press Cancel if accidental</Text>
                        </View>
                    )}

                    {status === 'SENDING' && (
                        <View className="items-center">
                            <ActivityIndicator size="large" color="#DC2626" />
                            <Text className="text-red-600 text-xl font-bold mt-4">CONTACTING AMBULANCE...</Text>
                        </View>
                    )}

                    {status === 'CONFIRMED' && (
                        <View className="items-center p-4 bg-green-100 rounded-xl border-2 border-green-500">
                            <Text className="text-green-700 text-2xl font-bold mb-2">AMBULANCE DISPATCHED</Text>
                            <Text className="text-gray-800 text-lg">ID: {ambulanceData?.ambulanceId}</Text>
                            <Text className="text-gray-800 text-lg font-bold">ETA: {ambulanceData?.eta} mins</Text>
                        </View>
                    )}

                    {status === 'ERROR' && (
                        <View className="items-center p-4 bg-red-100 rounded-xl border-2 border-red-500">
                            <Text className="text-red-700 text-2xl font-bold mb-2">CONNECTION FAILED</Text>
                            <Text className="text-gray-800 mb-4 text-center">Could not reach server. Please ensure you have internet or signal.</Text>
                        </View>
                    )}
                </View>

                {/* SOS Button Area */}
                <View className="my-8">
                    {status === 'COUNTDOWN' ? (
                        <View className="w-64 h-64 rounded-full bg-gray-200 items-center justify-center border-4 border-red-500">
                            <Pressable
                                className="bg-red-500 px-8 py-4 rounded-full"
                                onPress={handleCancel}
                            >
                                <Text className="text-white font-bold text-xl">CANCEL</Text>
                            </Pressable>
                        </View>
                    ) : status === 'ERROR' ? (
                        <Pressable
                            className="bg-red-600 w-64 h-64 rounded-full items-center justify-center shadow-lg"
                            onPress={handleRetry}
                        >
                            <Text className="text-white text-3xl font-bold">RETRY</Text>
                        </Pressable>
                    ) : status === 'CONFIRMED' ? (
                        <View className="w-64 h-64 items-center justify-center map-container">
                            {/* Map is already in background, maybe we show a mini map or just status */}
                            <View className="bg-white p-4 rounded-full shadow-lg elevation-5">
                                <Text className="text-4xl">🚑</Text>
                            </View>
                        </View>
                    ) : (
                        <SOSButton />
                    )}
                </View>

                {/* Location Status Footer */}
                <View className="absolute bottom-10 w-full items-center">
                    {errorMsg ? (
                        <Text className="text-red-500 font-medium">{errorMsg}</Text>
                    ) : (
                        <View className="flex-row items-center space-x-2">
                            <View className={`w-3 h-3 rounded-full ${location ? 'bg-green-500' : 'bg-yellow-500'}`} />
                            <Text className="text-gray-500 text-xs">
                                {location ? 'GPS Active • Precise Location' : 'Searching for GPS...'}
                            </Text>
                        </View>
                    )}
                </View>

            </View>
        </View>
    );
}


