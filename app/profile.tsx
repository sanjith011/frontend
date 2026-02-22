import React from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Heart,
    Settings,
    Shield,
    LogOut,
    ChevronRight,
    Edit2,
} from 'lucide-react-native';
import { colors, shadows } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export default function Profile() {
    const userInfo = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, New York, NY 10001',
        bloodType: 'O+',
        emergencyContact: 'Jane Doe - +1 (555) 987-6543',
    };

    const contactFields = [
        {
            icon: <Mail size={18} color={colors.primary[600]} />,
            label: 'Email',
            value: userInfo.email,
        },
        {
            icon: <Phone size={18} color={colors.primary[600]} />,
            label: 'Phone',
            value: userInfo.phone,
        },
        {
            icon: <MapPin size={18} color={colors.primary[600]} />,
            label: 'Address',
            value: userInfo.address,
        },
    ];

    const menuItems = [
        {
            icon: <Heart color={colors.emergency[600]} size={20} />,
            iconBg: colors.emergency[50],
            label: 'Medical Information',
            value: 'Blood type, allergies',
            onPress: () => { },
        },
        {
            icon: <Shield color={colors.primary[600]} size={20} />,
            iconBg: colors.primary[50],
            label: 'Emergency Contacts',
            value: '3 contacts added',
            onPress: () => { },
        },
        {
            icon: <Settings color={colors.neutral[600]} size={20} />,
            iconBg: colors.neutral[100],
            label: 'App Settings',
            value: 'Notifications, privacy',
            onPress: () => { },
        },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style="dark" />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <View>
                        <Text style={styles.headerLabel}>Account</Text>
                        <Text style={styles.headerTitle}>Profile</Text>
                    </View>
                    <Pressable
                        style={({ pressed }) => [
                            styles.settingsButton,
                            pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] },
                        ]}
                        onPress={() => { }}
                    >
                        <Settings color={colors.primary[600]} size={22} />
                    </Pressable>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Avatar Section */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarWrapper}>
                        <LinearGradient
                            colors={[colors.primary[400], colors.primary[600]]}
                            style={styles.avatarRing}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <View style={styles.avatarInner}>
                                <Text style={styles.avatarText}>{userInfo.name.charAt(0)}</Text>
                            </View>
                        </LinearGradient>
                        <Pressable style={styles.editAvatarButton}>
                            <Edit2 size={12} color="white" />
                        </Pressable>
                    </View>
                    <Text style={styles.userName}>{userInfo.name}</Text>
                    <Text style={styles.userSince}>Member since Jan 2024</Text>
                </View>

                {/* Contact Info Card */}
                <View style={styles.infoCard}>
                    {contactFields.map((field, index) => (
                        <View
                            key={index}
                            style={[
                                styles.infoRow,
                                index !== contactFields.length - 1 && styles.infoRowBorder,
                            ]}
                        >
                            <View style={styles.infoIconContainer}>
                                {field.icon}
                            </View>
                            <View style={styles.infoTextContainer}>
                                <Text style={styles.infoLabel}>{field.label}</Text>
                                <Text style={styles.infoValue}>{field.value}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Medical Info Cards */}
                <View style={styles.medicalRow}>
                    <LinearGradient
                        colors={[colors.emergency[500], colors.emergency[700]]}
                        style={[styles.medicalCard, styles.bloodTypeCard]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <View style={styles.medicalCardDecoration} />
                        <Heart size={20} color="white" />
                        <Text style={styles.medicalCardLabel}>Blood Type</Text>
                        <Text style={styles.medicalCardValue}>{userInfo.bloodType}</Text>
                    </LinearGradient>

                    <View style={[styles.medicalCard, styles.contactsCard]}>
                        <Shield size={20} color={colors.primary[600]} />
                        <Text style={styles.contactsLabel}>Contacts</Text>
                        <Text style={styles.contactsValue}>3 Active</Text>
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    <Text style={styles.menuSectionTitle}>Settings</Text>
                    <View style={styles.menuCard}>
                        {menuItems.map((item, index) => (
                            <Pressable
                                key={index}
                                style={({ pressed }) => [
                                    styles.menuItem,
                                    index !== menuItems.length - 1 && styles.menuItemBorder,
                                    pressed && styles.menuItemPressed,
                                ]}
                                onPress={item.onPress}
                            >
                                <View style={[styles.menuItemIcon, { backgroundColor: item.iconBg }]}>
                                    {item.icon}
                                </View>
                                <View style={styles.menuItemText}>
                                    <Text style={styles.menuItemLabel}>{item.label}</Text>
                                    <Text style={styles.menuItemValue}>{item.value}</Text>
                                </View>
                                <ChevronRight size={18} color={colors.neutral[300]} />
                            </Pressable>
                        ))}
                    </View>

                    {/* Logout Button */}
                    <Pressable
                        style={({ pressed }) => [
                            styles.logoutButton,
                            pressed && styles.logoutButtonPressed,
                        ]}
                    >
                        <LogOut size={20} color={colors.emergency[600]} />
                        <Text style={styles.logoutText}>Sign Out</Text>
                    </Pressable>

                    {/* App Version */}
                    <Text style={styles.versionText}>
                        Version 1.0.0 • Build 240
                    </Text>
                </View>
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
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' ? 48 : 12,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerLabel: {
        color: colors.neutral[500],
        fontSize: 14,
        fontWeight: '500',
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: '800',
        color: colors.neutral[900],
        letterSpacing: -0.5,
    },
    settingsButton: {
        backgroundColor: colors.primary[50],
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.primary[100],
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 110,
        gap: 24,
    },
    // Avatar
    avatarSection: {
        alignItems: 'center',
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarRing: {
        width: 100,
        height: 100,
        borderRadius: 50,
        padding: 4,
    },
    avatarInner: {
        flex: 1,
        backgroundColor: 'white',
        borderRadius: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: colors.primary[600],
        fontSize: 36,
        fontWeight: '800',
    },
    editAvatarButton: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        backgroundColor: colors.primary[600],
        padding: 8,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: 'white',
    },
    userName: {
        fontSize: 22,
        fontWeight: '800',
        color: colors.neutral[900],
    },
    userSince: {
        color: colors.neutral[500],
        fontWeight: '500',
        marginTop: 4,
        fontSize: 14,
    },
    // Info Card
    infoCard: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.neutral[200],
        ...shadows.sm,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
    },
    infoRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
    },
    infoIconContainer: {
        backgroundColor: colors.primary[50],
        padding: 10,
        borderRadius: 12,
        marginRight: 14,
    },
    infoTextContainer: {
        flex: 1,
    },
    infoLabel: {
        color: colors.neutral[400],
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    infoValue: {
        color: colors.neutral[900],
        fontWeight: '600',
        fontSize: 15,
        marginTop: 2,
    },
    // Medical Cards
    medicalRow: {
        flexDirection: 'row',
        gap: 12,
    },
    medicalCard: {
        flex: 1,
        padding: 20,
        borderRadius: 20,
    },
    bloodTypeCard: {
        position: 'relative',
        overflow: 'hidden',
        ...shadows.lg,
    },
    medicalCardDecoration: {
        position: 'absolute',
        right: -10,
        top: -10,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    medicalCardLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginTop: 10,
        letterSpacing: 0.5,
    },
    medicalCardValue: {
        color: 'white',
        fontSize: 28,
        fontWeight: '800',
        marginTop: 6,
    },
    contactsCard: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: colors.neutral[200],
        justifyContent: 'space-between',
        ...shadows.sm,
    },
    contactsLabel: {
        color: colors.neutral[400],
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        marginTop: 10,
        letterSpacing: 0.5,
    },
    contactsValue: {
        color: colors.neutral[900],
        fontSize: 22,
        fontWeight: '800',
        marginTop: 6,
    },
    // Menu
    menuSection: {
        gap: 0,
    },
    menuSectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.neutral[900],
        marginBottom: 12,
        paddingLeft: 4,
    },
    menuCard: {
        backgroundColor: 'white',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.neutral[200],
        overflow: 'hidden',
        ...shadows.sm,
    },
    menuItem: {
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuItemBorder: {
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
    },
    menuItemPressed: {
        backgroundColor: colors.neutral[50],
    },
    menuItemIcon: {
        padding: 8,
        borderRadius: 10,
        marginRight: 14,
    },
    menuItemText: {
        flex: 1,
    },
    menuItemLabel: {
        fontWeight: '600',
        color: colors.neutral[900],
        fontSize: 15,
    },
    menuItemValue: {
        color: colors.neutral[400],
        fontSize: 12,
        marginTop: 2,
        fontWeight: '500',
    },
    logoutButton: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 16,
        borderWidth: 1,
        borderColor: colors.emergency[200],
    },
    logoutButtonPressed: {
        backgroundColor: colors.emergency[50],
    },
    logoutText: {
        color: colors.emergency[600],
        fontWeight: '700',
        marginLeft: 8,
        fontSize: 15,
    },
    versionText: {
        textAlign: 'center',
        color: colors.neutral[400],
        fontSize: 12,
        fontWeight: '500',
        marginTop: 24,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
});
