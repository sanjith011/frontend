import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Calendar, Clock, MapPin, ChevronRight, AlertTriangle, CheckCircle, XCircle } from 'lucide-react-native';
import { colors, shadows } from '../constants/theme';

interface EmergencyEvent {
    id: string;
    date: string;
    time: string;
    location: string;
    status: 'resolved' | 'cancelled' | 'ongoing';
    type: string;
}

export default function History() {
    const [selectedFilter, setSelectedFilter] = useState<'all' | 'resolved' | 'cancelled'>('all');

    const mockHistory: EmergencyEvent[] = [
        {
            id: '1',
            date: '2024-01-15',
            time: '14:30',
            location: '123 Main St, Downtown',
            status: 'resolved',
            type: 'Medical Emergency',
        },
        {
            id: '2',
            date: '2024-01-10',
            time: '09:15',
            location: '456 Oak Ave, Uptown',
            status: 'cancelled',
            type: 'False Alarm',
        },
        {
            id: '3',
            date: '2024-01-05',
            time: '22:45',
            location: '789 Pine Rd, Suburbs',
            status: 'resolved',
            type: 'Accident',
        },
    ];

    const filteredHistory = mockHistory.filter((item) =>
        selectedFilter === 'all' ? true : item.status === selectedFilter
    );

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'resolved':
                return <CheckCircle size={20} color={colors.success[600]} />;
            case 'cancelled':
                return <XCircle size={20} color={colors.emergency[600]} />;
            default:
                return <AlertTriangle size={20} color={colors.neutral[500]} />;
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-neutral-50">
            <StatusBar style="dark" />

            {/* Header */}
            <View className="bg-white/80 backdrop-blur-lg px-6 pt-12 pb-6 border-b border-neutral-200/50">
                <View className="flex-row items-center justify-between mb-6">
                    <View>
                        <Text className="text-neutral-500 text-sm font-medium">Records</Text>
                        <Text className="text-3xl font-bold text-neutral-900">History</Text>
                    </View>
                    <View className="bg-primary-50 p-3 rounded-2xl">
                        <Calendar color={colors.primary[600]} size={24} />
                    </View>
                </View>

                {/* Filter Tabs */}
                <View className="flex-row bg-neutral-100 p-1 rounded-xl">
                    {(['all', 'resolved', 'cancelled'] as const).map((filter) => (
                        <Pressable
                            key={filter}
                            onPress={() => setSelectedFilter(filter)}
                            className={`flex-1 py-3 rounded-lg ${selectedFilter === filter ? 'bg-white shadow-sm' : ''
                                }`}
                        >
                            <Text
                                className={`text-center font-semibold text-sm capitalize ${selectedFilter === filter ? 'text-primary-600' : 'text-neutral-600'
                                    }`}
                            >
                                {filter}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ padding: 24, paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            >
                {filteredHistory.length > 0 ? (
                    <View className="gap-6">
                        {filteredHistory.map((item) => (
                            <Pressable
                                key={item.id}
                                className="bg-white p-6 rounded-2xl border border-neutral-200 active:scale-[0.98] transition-all"
                                style={shadows.md}
                            >
                                <View className="flex-row items-center justify-between mb-4">
                                    <View className="flex-row items-center gap-3">
                                        <View
                                            className={`p-3 rounded-xl ${item.status === 'resolved'
                                                    ? 'bg-success-50'
                                                    : item.status === 'cancelled'
                                                        ? 'bg-emergency-50'
                                                        : 'bg-neutral-50'
                                                }`}
                                        >
                                            {getStatusIcon(item.status)}
                                        </View>
                                        <View>
                                            <Text className="font-bold text-neutral-900 text-lg">{item.type}</Text>
                                            <Text
                                                className={`text-xs font-semibold uppercase ${item.status === 'resolved'
                                                        ? 'text-success-600'
                                                        : item.status === 'cancelled'
                                                            ? 'text-emergency-600'
                                                            : 'text-neutral-500'
                                                    }`}
                                            >
                                                {item.status}
                                            </Text>
                                        </View>
                                    </View>
                                    <ChevronRight size={20} color={colors.neutral[300]} />
                                </View>

                                <View className="ml-14 gap-3">
                                    <View className="flex-row items-center gap-2">
                                        <Calendar size={16} color={colors.neutral[400]} />
                                        <Text className="text-neutral-600 text-sm font-medium">
                                            {item.date} • {item.time}
                                        </Text>
                                    </View>
                                    <View className="flex-row items-center gap-2">
                                        <MapPin size={16} color={colors.neutral[400]} />
                                        <Text className="text-neutral-600 text-sm flex-1" numberOfLines={1}>
                                            {item.location}
                                        </Text>
                                    </View>
                                </View>
                            </Pressable>
                        ))}
                    </View>
                ) : (
                    <View className="items-center justify-center py-20">
                        <View className="bg-neutral-100 p-8 rounded-full mb-4">
                            <Calendar color={colors.neutral[400]} size={40} />
                        </View>
                        <Text className="text-lg font-bold text-neutral-800">No History Records</Text>
                        <Text className="text-neutral-500 text-center mt-2 px-10">
                            Past emergency requests will appear here
                        </Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
