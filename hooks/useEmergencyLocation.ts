import { useState, useEffect, useRef } from 'react';
import * as Location from 'expo-location';
import { Alert, Linking } from 'react-native';
import { useSOSStore } from '../store/useSOSStore';

export const useEmergencyLocation = () => {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [permissionDenied, setPermissionDenied] = useState(false);
    const { status } = useSOSStore();
    const subscriptionRef = useRef<Location.LocationSubscription | null>(null);

    // Request permissions and get initial location on mount
    useEffect(() => {
        (async () => {
            try {
                const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
                if (permStatus !== 'granted') {
                    setPermissionDenied(true);
                    setErrorMsg('Location permission denied');
                    return;
                }

                setPermissionDenied(false);
                const currentLoc = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High,
                });
                setLocation(currentLoc);
                setErrorMsg(null);
            } catch (err) {
                console.warn('Location error:', err);
                // Try last known location as fallback
                try {
                    const lastKnown = await Location.getLastKnownPositionAsync();
                    if (lastKnown) {
                        setLocation(lastKnown);
                        setErrorMsg('Using last known location (low accuracy)');
                    } else {
                        setErrorMsg('Could not determine location');
                    }
                } catch {
                    setErrorMsg('Could not determine location');
                }
            }
        })();
    }, []);

    // Watch position when SOS is active
    useEffect(() => {
        if (status === 'SENDING' || status === 'CONFIRMED') {
            (async () => {
                try {
                    subscriptionRef.current = await Location.watchPositionAsync(
                        {
                            accuracy: Location.Accuracy.BestForNavigation,
                            timeInterval: 2000,
                            distanceInterval: 5,
                        },
                        (newLocation) => {
                            setLocation(newLocation);
                        }
                    );
                } catch (err) {
                    console.warn('Watch position error:', err);
                }
            })();
        } else {
            // Stop watching when not active
            if (subscriptionRef.current) {
                subscriptionRef.current.remove();
                subscriptionRef.current = null;
            }
        }

        return () => {
            if (subscriptionRef.current) {
                subscriptionRef.current.remove();
                subscriptionRef.current = null;
            }
        };
    }, [status]);

    const openSettings = () => {
        Linking.openSettings();
    };

    return { location, errorMsg, permissionDenied, openSettings };
};
