import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const UPCOMING_TRIPS = [
    {
        id: '1',
        destination: 'Mount Fuji',
        location: 'Honshu, Japan',
        date: '20 - 24 Feb, 2026',
        image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=800&auto=format&fit=crop',
        status: 'Confirmed',
        days: 4
    },
    {
        id: '2',
        destination: 'Santorini',
        location: 'Aegean Sea, Greece',
        date: '10 - 15 Mar, 2026',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop',
        status: 'Pending',
        days: 5
    }
];

const PAST_TRIPS = [
    {
        id: '3',
        destination: 'Bali',
        location: 'Indonesia',
        date: '10 - 15 Dec, 2025',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
        status: 'Completed',
        days: 5
    }
];

export default function TripsScreen() {
    const { colorScheme } = useColorScheme();
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

    const trips = activeTab === 'upcoming' ? UPCOMING_TRIPS : PAST_TRIPS;

    const navigateToDetail = (id: string) => {
        router.push({ pathname: '/details/[id]', params: { id } });
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-slate-950">
            <View className="flex-1 px-6 pt-4">
                {/* Header */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-3xl font-extrabold text-slate-900 dark:text-white">My Trips</Text>
                    <TouchableOpacity className="bg-slate-100 dark:bg-slate-900 p-2 rounded-full border border-slate-200 dark:border-slate-800">
                        <Ionicons name="search" size={20} color={colorScheme === 'dark' ? 'white' : 'black'} />
                    </TouchableOpacity>
                </View>

                {/* Tabs Switcher - Simplified Styles */}
                <View className="flex-row bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl mb-6 border border-slate-200 dark:border-slate-800">
                    <TouchableOpacity
                        onPress={() => setActiveTab('upcoming')}
                        style={[
                            styles.tabItem,
                            activeTab === 'upcoming' && (colorScheme === 'dark' ? styles.activeTabDark : styles.activeTabLight)
                        ]}
                    >
                        <Text style={[
                            styles.tabText,
                            activeTab === 'upcoming' ? (colorScheme === 'dark' ? styles.activeTextDark : styles.activeTextLight) : styles.inactiveText
                        ]}>Upcoming</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActiveTab('past')}
                        style={[
                            styles.tabItem,
                            activeTab === 'past' && (colorScheme === 'dark' ? styles.activeTabDark : styles.activeTabLight)
                        ]}
                    >
                        <Text style={[
                            styles.tabText,
                            activeTab === 'past' ? (colorScheme === 'dark' ? styles.activeTextDark : styles.activeTextLight) : styles.inactiveText
                        ]}>Past</Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                    {trips.length > 0 ? (
                        <View className="gap-5">
                            {trips.map((trip) => (
                                <TouchableOpacity
                                    key={trip.id}
                                    activeOpacity={0.8}
                                    onPress={() => navigateToDetail(trip.id)}
                                    className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm relative"
                                >
                                    <Image
                                        source={{ uri: trip.image }}
                                        style={{ width: '100%', height: 160 }}
                                        contentFit="cover"
                                    />
                                    <View className="absolute top-4 right-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                        <Text className={`text-xs font-bold ${trip.status === 'Confirmed' ? 'text-green-600' :
                                                trip.status === 'Pending' ? 'text-orange-500' : 'text-slate-500'
                                            }`}>{trip.status}</Text>
                                    </View>

                                    <View className="p-4">
                                        <View className="flex-row justify-between items-start mb-2">
                                            <View>
                                                <Text className="text-xl font-bold text-slate-900 dark:text-white">{trip.destination}</Text>
                                                <View className="flex-row items-center mt-1">
                                                    <Ionicons name="location-outline" size={14} color="#64748b" />
                                                    <Text className="text-slate-500 dark:text-slate-400 text-xs ml-1">{trip.location}</Text>
                                                </View>
                                            </View>
                                            <View className="flex-row items-center bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-lg">
                                                <Ionicons name="time-outline" size={14} color="#6366f1" />
                                                <Text className="text-indigo-600 dark:text-indigo-300 text-xs font-bold ml-1">{trip.days} Days</Text>
                                            </View>
                                        </View>

                                        <View className="h-[1px] bg-slate-100 dark:bg-slate-800 my-3" />

                                        <View className="flex-row justify-between items-center">
                                            <View className="flex-row items-center">
                                                <Ionicons name="calendar-clear-outline" size={16} color="#94a3b8" />
                                                <Text className="text-slate-500 text-sm font-medium ml-2">{trip.date}</Text>
                                            </View>
                                            <View className="bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
                                                <Text className="text-slate-900 dark:text-white text-xs font-bold">Details</Text>
                                            </View>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    ) : (
                        <View className="items-center justify-center py-20">
                            <View className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full items-center justify-center mb-4">
                                <Ionicons name="airplane-outline" size={32} color="#94a3b8" />
                            </View>
                            <Text className="text-slate-900 dark:text-white text-lg font-bold">No trips found</Text>
                            <Text className="text-slate-500 text-center mt-2 px-10">
                                You haven't booked any trips yet. Start exploring to find your next adventure!
                            </Text>
                            <TouchableOpacity
                                onPress={() => router.push('/')}
                                className="mt-6 bg-indigo-600 px-6 py-3 rounded-full"
                            >
                                <Text className="text-white font-bold">Start Exploring</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tabItem: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 12,
    },
    activeTabLight: {
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    activeTabDark: {
        backgroundColor: '#1e293b',
    },
    tabText: {
        fontWeight: 'bold',
    },
    activeTextLight: {
        color: '#4f46e5',
    },
    activeTextDark: {
        color: '#ffffff',
    },
    inactiveText: {
        color: '#64748b',
    }
});
