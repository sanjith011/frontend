import React from 'react';
import { View, StyleSheet, Platform, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from './SafeMap'; // Default to native, bundler handles .web extension
import { colors, shadows } from '../constants/theme';

interface EmergencyMapProps {
    location: {
        coords: {
            latitude: number;
            longitude: number;
        };
    } | null;
    status: string;
}

export const EmergencyMap = ({ location, status }: EmergencyMapProps) => {
    if (!location) {
        return (
            <View style={styles.container}>
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>📍 Acquiring location...</Text>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {Platform.OS === 'web' ? (
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>🗺 Map Preview</Text>
                    <Text style={styles.coords}>
                        {location.coords.latitude.toFixed(6)}, {location.coords.longitude.toFixed(6)}
                    </Text>
                </View>
            ) : (
                <MapView
                    provider={PROVIDER_GOOGLE}
                    style={styles.map}
                    initialRegion={{
                        latitude: location.coords.latitude,
                        longitude: location.coords.longitude,
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01,
                    }}
                >
                    <Marker
                        coordinate={{
                            latitude: location.coords.latitude,
                            longitude: location.coords.longitude,
                        }}
                        title="Your Location"
                    />
                </MapView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 280,
        width: '100%',
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: colors.neutral[200],
        ...shadows.md,
    },
    map: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        backgroundColor: colors.neutral[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.neutral[600],
    },
    coords: {
        fontSize: 12,
        color: colors.neutral[500],
        marginTop: 8,
        fontWeight: '500',
    }
});
