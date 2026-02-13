import React from 'react';
import { View, Text } from 'react-native';

// Mock constants/components for Web to prevent crashes
export const PROVIDER_GOOGLE = 'google';
export const Marker = (props: any) => null;

const MapView = (props: any) => {
    return (
        <View style={{ flex: 1, backgroundColor: '#e0e0e0', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: '#666' }}>Maps are not supported on Web</Text>
        </View>
    );
};

export default MapView;
