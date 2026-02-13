import React from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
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

export default function Profile() {
    const userInfo = {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, New York, NY 10001',
        bloodType: 'O+',
        emergencyContact: 'Jane Doe - +1 (555) 987-6543',
    };

    const menuItems = [
        {
            icon: <Heart color={colors.emergency[600]} size={20} />,
            label: 'Medical Information',
            value: 'Blood type, allergies',
            onPress: () => { },
        },
        {
            icon: <Shield color={colors.primary[600]} size={20} />,
            label: 'Emergency Contacts',
            value: '3 contacts added',
            onPress: () => { },
        },
        {
            icon: <Settings color={colors.neutral[600]} size={20} />,
            label: 'App Settings',
            value: 'Notifications, privacy',
            onPress: () => { },
        },
    ];

    return (
        <SafeAreaView className="flex-1 bg-neutral-50">
            <StatusBar style="dark" />

            {/* Header */}
            <View className="bg-white/80 backdrop-blur-lg px-6 pt-12 pb-6 border-b border-neutral-200/50">
                <View className="flex-row items-center justify-between">
                    <View>
                        <Text className="text-neutral-500 text-sm font-medium">Account</Text>
                        <Text className="text-3xl font-bold text-neutral-900">Profile</Text>
                    </View>
                    <Pressable className="bg-primary-50 p-3 rounded-2xl active:scale-95 transition" onPress={() => { }}>
                        <Settings color={colors.primary[600]} size={24} />
                    </Pressable>
                </View>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Card */}
                <View className="px-6 py-6">
                    <View className="items-center">
                        {/* Avatar */}
                        <View className="relative">
                            <View
                                className="bg-primary-100 w-24 h-24 rounded-full items-center justify-center border-4 border-white"
                                style={shadows.md}
                            >
                                <Text className="text-primary-600 text-3xl font-bold">{userInfo.name.charAt(0)}</Text>
                            </View>
                            <Pressable className="absolute bottom-0 right-0 bg-primary-600 p-2 rounded-full border-2 border-white active:scale-90 transition">
                                <Edit2 size={12} color="white" />
                            </Pressable>
                        </View>

                        {/* User Info */}
                        <View className="mt-4 items-center">
                            <Text className="text-xl font-bold text-neutral-900">{userInfo.name}</Text>
                            <Text className="text-neutral-500 font-medium mt-1">Member since Jan 2024</Text>
                        </View>
                    </View>
                </View>

                {/* Content */}
                <View className="px-6 gap-6">
                    {/* Contact Info */}
                    <View className="bg-white p-6 rounded-2xl border border-neutral-200" style={shadows.sm}>
                        <View className="flex-row items-center mb-4 pb-4 border-b border-neutral-100">
                            <View className="bg-primary-50 p-2.5 rounded-xl mr-3">
                                <Mail size={18} color={colors.primary[600]} />
                            </View>
                            <View className="flex-1">
                                <Text className="text-neutral-400 text-xs font-bold uppercase">Email</Text>
                                <Text className="text-neutral-900 font-semibold">{userInfo.email}</Text>
                            </View>
                        </View>
                        <View className="flex-row items-center mb-4 pb-4 border-b border-neutral-100">
                            <View className="bg-primary-50 p-2.5 rounded-xl mr-3">
                                <Phone size={18} color={colors.primary[600]} />
                            </View>
                            <View className="flex-1">
                                <Text className="text-neutral-400 text-xs font-bold uppercase">Phone</Text>
                                <Text className="text-neutral-900 font-semibold">{userInfo.phone}</Text>
                            </View>
                        </View>
                        <View className="flex-row items-center">
                            <View className="bg-primary-50 p-2.5 rounded-xl mr-3">
                                <MapPin size={18} color={colors.primary[600]} />
                            </View>
                            <View className="flex-1">
                                <Text className="text-neutral-400 text-xs font-bold uppercase">Address</Text>
                                <Text className="text-neutral-900 font-semibold leading-5">{userInfo.address}</Text>
                            </View>
                        </View>
                    </View>

                    {/* Medical Info Cards */}
                    <View className="flex-row gap-3">
                        <View className="flex-1 bg-emergency-600 p-5 rounded-2xl relative overflow-hidden" style={shadows.lg}>
                            <View className="absolute -right-4 -top-4 bg-white/10 w-20 h-20 rounded-full" />
                            <Heart size={20} color="white" />
                            <Text className="text-emergency-100 text-xs font-bold uppercase mt-2">Blood Type</Text>
                            <Text className="text-white text-2xl font-bold mt-1">{userInfo.bloodType}</Text>
                        </View>
                        <View className="flex-1 bg-white p-5 rounded-2xl border border-neutral-200 justify-between" style={shadows.sm}>
                            <View>
                                <Shield size={20} color={colors.primary[600]} />
                                <Text className="text-neutral-400 text-xs font-bold uppercase mt-2">Contacts</Text>
                            </View>
                            <Text className="text-neutral-900 text-xl font-bold mt-1">3 Active</Text>
                        </View>
                    </View>

                    {/* Menu Items */}
                    <View>
                        <Text className="text-base font-bold text-neutral-900 mb-3 px-1">Settings</Text>

                        <View className="bg-white rounded-2xl border border-neutral-200 overflow-hidden" style={shadows.sm}>
                            {menuItems.map((item, index) => (
                                <Pressable
                                    key={index}
                                    className={`p-4 flex-row items-center ${index !== menuItems.length - 1 ? 'border-b border-neutral-100' : ''
                                        } active:bg-neutral-50 transition`}
                                    onPress={item.onPress}
                                >
                                    <View className="p-2 bg-neutral-50 rounded-lg mr-3">{item.icon}</View>
                                    <View className="flex-1">
                                        <Text className="font-semibold text-neutral-900 text-sm">{item.label}</Text>
                                        <Text className="text-neutral-400 text-xs mt-0.5 font-medium">{item.value}</Text>
                                    </View>
                                    <ChevronRight size={18} color={colors.neutral[300]} />
                                </Pressable>
                            ))}
                        </View>

                        {/* Logout Button */}
                        <Pressable className="bg-white p-4 rounded-2xl flex-row items-center justify-center mt-4 border border-emergency-200 active:bg-emergency-50 transition">
                            <LogOut size={20} color={colors.emergency[600]} />
                            <Text className="text-emergency-600 font-bold ml-2">Sign Out</Text>
                        </Pressable>

                        {/* App Version */}
                        <Text className="text-center text-neutral-400 text-xs font-medium mt-6 mb-4 uppercase tracking-wider">
                            Version 1.0.0 • Build 240
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
