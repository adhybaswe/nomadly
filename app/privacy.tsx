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

export default function PrivacyScreen() {
    const { colorScheme } = useColorScheme();

    const SECTIONS = [
        {
            title: 'Data Collection',
            content: 'We collect information to provide better services to all our users. This includes basic info like your name and email, as well as travel preferences to curate your experience.',
            icon: 'eye-outline'
        },
        {
            title: 'Location Services',
            content: 'Nomadly uses your location to find nearby hidden gems and provide accurate weather data. You can disable this at any time in your device settings.',
            icon: 'location-outline'
        },
        {
            title: 'Third-party Sharing',
            content: 'We do not sell your personal data to third parties. We only share information with partners essential for completing your bookings (e.g., hotels, tour guides).',
            icon: 'share-social-outline'
        },
        {
            title: 'Data Security',
            content: 'We work hard to protect Nomadly and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold.',
            icon: 'shield-checkmark-outline'
        }
    ];

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <Stack.Screen options={{
                title: 'Privacy & Security',
                headerShown: true,
                headerBackTitle: 'Back',
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colorScheme === 'dark' ? '#020617' : '#ffffff' },
                headerTitleStyle: { color: colorScheme === 'dark' ? '#ffffff' : '#0f172a' },
            }} />
            <StatusBar
                key={`privacy-${colorScheme}`}
                style={Platform.OS === 'ios' ? 'light' : colorScheme === 'dark' ? 'light' : 'dark'}
                backgroundColor={colorScheme === 'dark' ? '#020617' : '#ffffff'}
                translucent={false}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24 }}>
                <View className="mb-8">
                    <Text className="text-slate-900 dark:text-white text-2xl font-bold mb-2">Protecting Your Data</Text>
                    <Text className="text-slate-500 dark:text-slate-400 leading-6">
                        At Nomadly, your privacy is our top priority. Learn how we handle your information and the steps we take to keep it secure.
                    </Text>
                </View>

                <View className="gap-6">
                    {SECTIONS.map((section) => (
                        <View key={section.title} className="bg-slate-50 dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800">
                            <View className="flex-row items-center mb-4">
                                <View className="bg-indigo-600 w-10 h-10 rounded-xl items-center justify-center">
                                    <Ionicons name={section.icon as any} size={20} color="white" />
                                </View>
                                <Text className="text-slate-900 dark:text-white text-lg font-bold ml-3">{section.title}</Text>
                            </View>
                            <Text className="text-slate-500 dark:text-slate-400 leading-6">
                                {section.content}
                            </Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity className="mt-10 bg-slate-900 dark:bg-indigo-600 p-5 rounded-2xl items-center">
                    <Text className="text-white font-bold">Download My Data</Text>
                </TouchableOpacity>

                <Text className="text-slate-400 text-center mt-6 text-xs font-medium">
                    Last Updated: February 5, 2026
                </Text>
            </ScrollView>
        </View>
    );
}
