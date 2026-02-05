import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import React from 'react';
import {
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function HelpScreen() {
    const { colorScheme } = useColorScheme();

    const FAQS = [
        { q: 'How do I book a destination?', a: 'Simple! Go to any destination detail page and tap "Book Now". Follow the instructions to complete your booking.' },
        { q: 'Can I cancel my booking?', a: 'Yes, most bookings can be cancelled up to 48 hours before the trip. Check specific destination policies for details.' },
        { q: 'How to save hidden gems?', a: 'Tap the heart or bookmark icon on any destination card to save it to your Vault.' },
    ];

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <Stack.Screen options={{
                title: 'Help Center',
                headerShown: true,
                headerBackTitle: 'Back',
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colorScheme === 'dark' ? '#020617' : '#ffffff' },
                headerTitleStyle: { color: colorScheme === 'dark' ? '#ffffff' : '#0f172a' },
            }} />
            <StatusBar
                key={`help-${colorScheme}`}
                style={Platform.OS === 'ios' ? 'light' : colorScheme === 'dark' ? 'light' : 'dark'}
                backgroundColor={colorScheme === 'dark' ? '#020617' : '#ffffff'}
                translucent={false}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24 }}>
                {/* Search Bar */}
                <View className="mb-8">
                    <Text className="text-slate-900 dark:text-white text-2xl font-bold mb-4">How can we help?</Text>
                    <View className="flex-row items-center bg-slate-100 dark:bg-slate-900 px-4 py-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                        <Ionicons name="search" size={20} color="#94a3b8" />
                        <TextInput
                            placeholder="Search help articles..."
                            placeholderTextColor="#94a3b8"
                            className="ml-3 flex-1 text-slate-800 dark:text-slate-200 font-medium"
                        />
                    </View>
                </View>

                {/* Contact Support Cards */}
                <View className="flex-row gap-4 mb-10">
                    <TouchableOpacity className="flex-1 bg-indigo-50 dark:bg-indigo-900/20 p-5 rounded-3xl border border-indigo-100 dark:border-indigo-800 items-center">
                        <View className="bg-indigo-600 w-12 h-12 rounded-2xl items-center justify-center mb-3">
                            <Ionicons name="chatbubble-ellipses" size={24} color="white" />
                        </View>
                        <Text className="text-indigo-900 dark:text-indigo-200 font-bold">Live Chat</Text>
                        <Text className="text-indigo-400 text-xs mt-1">2m wait time</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 items-center">
                        <View className="bg-slate-200 dark:bg-slate-800 w-12 h-12 rounded-2xl items-center justify-center mb-3">
                            <Ionicons name="mail" size={24} color="#6366f1" />
                        </View>
                        <Text className="text-slate-900 dark:text-white font-bold">Email Us</Text>
                        <Text className="text-slate-400 text-xs mt-1">24h response</Text>
                    </TouchableOpacity>
                </View>

                {/* FAQs */}
                <Text className="text-slate-900 dark:text-white text-xl font-bold mb-6">Frequently Asked Questions</Text>
                <View className="gap-4">
                    {FAQS.map((faq, i) => (
                        <View key={i} className="p-5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-3xl">
                            <Text className="text-slate-900 dark:text-white font-bold mb-2">{faq.q}</Text>
                            <Text className="text-slate-500 dark:text-slate-400 leading-6">{faq.a}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity className="mt-10 p-5 items-center">
                    <Text className="text-slate-400 font-medium italic">Nomadly Version 1.0.0 (Experimental)</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
