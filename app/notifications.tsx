import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import React from 'react';
import {
    Platform,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const NOTIFICATIONS = [
    {
        id: '1',
        title: 'New Hidden Gem!',
        message: 'Explore the newly discovered Crystal Caves in Iceland.',
        time: '2 hours ago',
        type: 'discovery',
        unread: true
    },
    {
        id: '2',
        title: 'Booking Confirmed',
        message: 'Your trip to Mount Fuji has been confirmed for next month.',
        time: '5 hours ago',
        type: 'booking',
        unread: true
    },
    {
        id: '3',
        title: 'Vault Update',
        message: 'One of your saved destinations has a lower price today!',
        time: '1 day ago',
        type: 'vault',
        unread: false
    },
    {
        id: '4',
        title: 'Welcome to Nomadly',
        message: 'Start your journey by exploring curated destinations.',
        time: '2 days ago',
        type: 'system',
        unread: false
    }
];

export default function NotificationsScreen() {
    const { colorScheme } = useColorScheme();

    const getIcon = (type: string) => {
        switch (type) {
            case 'discovery': return 'map-outline';
            case 'booking': return 'calendar-outline';
            case 'vault': return 'bookmark-outline';
            default: return 'notifications-outline';
        }
    };

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <Stack.Screen options={{
                headerShown: true,
                title: 'Notifications',
                headerLargeTitle: true,
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colorScheme === 'dark' ? '#020617' : '#ffffff' },
                headerTitleStyle: { color: colorScheme === 'dark' ? '#ffffff' : '#0f172a' },
            }} />
            <StatusBar
                key={`notifications-${colorScheme}`}
                style={Platform.OS === 'ios' ? 'light' : colorScheme === 'dark' ? 'light' : 'dark'}
                backgroundColor={colorScheme === 'dark' ? '#020617' : '#ffffff'}
                translucent={false}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 10, paddingBottom: 40 }}
            >
                <View className="gap-4">
                    {NOTIFICATIONS.map((notif) => (
                        <TouchableOpacity
                            key={notif.id}
                            activeOpacity={0.7}
                            className={`p-5 rounded-3xl flex-row items-center border ${notif.unread
                                ? 'bg-indigo-50/50 dark:bg-indigo-900/20 border-indigo-100 dark:border-indigo-800'
                                : 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800'
                                }`}
                        >
                            <View className={`${notif.unread ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'
                                } w-12 h-12 rounded-2xl items-center justify-center`}>
                                <Ionicons
                                    name={getIcon(notif.type) as any}
                                    size={24}
                                    color={notif.unread ? 'white' : '#64748b'}
                                />
                            </View>

                            <View className="flex-1 ml-4 pr-2">
                                <View className="flex-row justify-between items-start mb-1">
                                    <Text className={`text-lg ${notif.unread ? 'font-bold text-slate-900 dark:text-white' : 'font-semibold text-slate-700 dark:text-slate-300'
                                        }`}>
                                        {notif.title}
                                    </Text>
                                    {notif.unread && (
                                        <View className="w-2.5 h-2.5 bg-indigo-600 rounded-full mt-1.5" />
                                    )}
                                </View>
                                <Text className="text-slate-500 dark:text-slate-400 text-sm leading-5 mb-2">
                                    {notif.message}
                                </Text>
                                <Text className="text-slate-400 text-xs font-medium">
                                    {notif.time}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity className="mt-8 self-center">
                    <Text className="text-indigo-600 font-bold">Mark all as read</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
