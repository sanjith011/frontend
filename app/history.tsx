import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, SafeAreaView, StyleSheet, Platform } from 'react-native';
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

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'resolved':
                return { bg: colors.success[50], text: colors.success[600], border: colors.success[100] };
            case 'cancelled':
                return { bg: colors.emergency[50], text: colors.emergency[600], border: colors.emergency[100] };
            default:
                return { bg: colors.neutral[50], text: colors.neutral[500], border: colors.neutral[200] };
        }
    };

    const filters = ['all', 'resolved', 'cancelled'] as const;

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style="dark" />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <View>
                        <Text style={styles.headerLabel}>Records</Text>
                        <Text style={styles.headerTitle}>History</Text>
                    </View>
                    <View style={styles.headerIcon}>
                        <Calendar color={colors.primary[600]} size={22} />
                    </View>
                </View>

                {/* Filter Tabs */}
                <View style={styles.filterContainer}>
                    {filters.map((filter) => (
                        <Pressable
                            key={filter}
                            onPress={() => setSelectedFilter(filter)}
                            style={[
                                styles.filterTab,
                                selectedFilter === filter && styles.filterTabActive,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    selectedFilter === filter && styles.filterTextActive,
                                ]}
                            >
                                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {filteredHistory.length > 0 ? (
                    <View style={styles.cardList}>
                        {filteredHistory.map((item) => {
                            const statusStyle = getStatusStyle(item.status);
                            return (
                                <Pressable
                                    key={item.id}
                                    style={({ pressed }) => [
                                        styles.card,
                                        pressed && styles.cardPressed,
                                    ]}
                                >
                                    <View style={styles.cardTop}>
                                        <View style={styles.cardTopLeft}>
                                            <View style={[styles.statusIconContainer, { backgroundColor: statusStyle.bg, borderColor: statusStyle.border }]}>
                                                {getStatusIcon(item.status)}
                                            </View>
                                            <View>
                                                <Text style={styles.cardType}>{item.type}</Text>
                                                <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                                                    <Text style={[styles.statusBadgeText, { color: statusStyle.text }]}>
                                                        {item.status.toUpperCase()}
                                                    </Text>
                                                </View>
                                            </View>
                                        </View>
                                        <ChevronRight size={20} color={colors.neutral[300]} />
                                    </View>

                                    <View style={styles.cardDetails}>
                                        <View style={styles.detailRow}>
                                            <Calendar size={14} color={colors.neutral[400]} />
                                            <Text style={styles.detailText}>
                                                {item.date} • {item.time}
                                            </Text>
                                        </View>
                                        <View style={styles.detailRow}>
                                            <MapPin size={14} color={colors.neutral[400]} />
                                            <Text style={styles.detailText} numberOfLines={1}>
                                                {item.location}
                                            </Text>
                                        </View>
                                    </View>
                                </Pressable>
                            );
                        })}
                    </View>
                ) : (
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIcon}>
                            <Calendar color={colors.neutral[300]} size={48} />
                        </View>
                        <Text style={styles.emptyTitle}>No History Records</Text>
                        <Text style={styles.emptySubtitle}>
                            Past emergency requests will appear here
                        </Text>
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
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingTop: Platform.OS === 'android' ? 48 : 12,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.neutral[100],
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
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
    headerIcon: {
        backgroundColor: colors.primary[50],
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.primary[100],
    },
    filterContainer: {
        flexDirection: 'row',
        backgroundColor: colors.neutral[100],
        padding: 4,
        borderRadius: 14,
    },
    filterTab: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    filterTabActive: {
        backgroundColor: 'white',
        ...shadows.sm,
    },
    filterText: {
        fontWeight: '600',
        fontSize: 14,
        color: colors.neutral[500],
    },
    filterTextActive: {
        color: colors.primary[600],
        fontWeight: '700',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 110,
    },
    cardList: {
        gap: 16,
    },
    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.neutral[200],
        ...shadows.sm,
    },
    cardPressed: {
        transform: [{ scale: 0.98 }],
        opacity: 0.95,
    },
    cardTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    cardTopLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    statusIconContainer: {
        padding: 12,
        borderRadius: 14,
        borderWidth: 1,
    },
    cardType: {
        fontWeight: '700',
        color: colors.neutral[900],
        fontSize: 16,
        marginBottom: 4,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    statusBadgeText: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    cardDetails: {
        marginLeft: 46,
        gap: 10,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detailText: {
        color: colors.neutral[600],
        fontSize: 13,
        fontWeight: '500',
        flex: 1,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 80,
    },
    emptyIcon: {
        backgroundColor: colors.neutral[100],
        padding: 32,
        borderRadius: 999,
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.neutral[800],
    },
    emptySubtitle: {
        color: colors.neutral[500],
        textAlign: 'center',
        marginTop: 8,
        paddingHorizontal: 40,
        fontSize: 15,
        lineHeight: 22,
    },
});
