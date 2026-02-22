import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet, Platform } from 'react-native';
import { Home, History, User } from 'lucide-react-native';
import { colors } from '../constants/theme';
import '../global.css';

export default function Layout() {
    return (
        <>
            <StatusBar style="dark" />
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: colors.primary[600],
                    tabBarInactiveTintColor: colors.neutral[400],
                    tabBarStyle: {
                        backgroundColor: 'rgba(255, 255, 255, 0.92)',
                        borderTopWidth: 0,
                        height: Platform.OS === 'ios' ? 88 : 72,
                        paddingBottom: Platform.OS === 'ios' ? 28 : 12,
                        paddingTop: 12,
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        elevation: 0,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -4 },
                        shadowOpacity: 0.06,
                        shadowRadius: 16,
                    },
                    tabBarLabelStyle: {
                        fontSize: 11,
                        fontWeight: '700',
                        letterSpacing: 0.3,
                        marginTop: 2,
                    },
                    tabBarIconStyle: {
                        marginTop: 2,
                    },
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: 'Home',
                        tabBarIcon: ({ color, focused }) => (
                            <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
                                <Home color={color} size={22} strokeWidth={focused ? 2.5 : 2} />
                            </View>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="history"
                    options={{
                        title: 'History',
                        tabBarIcon: ({ color, focused }) => (
                            <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
                                <History color={color} size={22} strokeWidth={focused ? 2.5 : 2} />
                            </View>
                        ),
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: 'Profile',
                        tabBarIcon: ({ color, focused }) => (
                            <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
                                <User color={color} size={22} strokeWidth={focused ? 2.5 : 2} />
                            </View>
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}

const styles = StyleSheet.create({
    iconWrapper: {
        width: 40,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapperActive: {
        backgroundColor: colors.primary[50],
    },
});
