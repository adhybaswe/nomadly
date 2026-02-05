import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useNavigation } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React from 'react';
import {
    ScrollView,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const navigation = useNavigation();
    const { colorScheme, toggleColorScheme } = useColorScheme();

    const SETTINGS_OPTIONS = [
        { icon: 'notifications-outline', label: 'Notifications', type: 'link', path: 'notifications' },
        { icon: 'shield-checkmark-outline', label: 'Privacy & Security', type: 'link', path: 'privacy' },
        { icon: 'color-palette-outline', label: 'Dark Mode', type: 'toggle' },
        { icon: 'help-circle-outline', label: 'Help Center', type: 'link', path: 'help' },
        { icon: 'information-circle-outline', label: 'About Nomadly', type: 'link', path: 'about' },
    ];

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-slate-950">
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* Profile Header */}
                <View className="items-center pt-8 pb-10 px-6">
                    <View className="relative">
                        <View className="w-32 h-32 rounded-full border-4 border-indigo-500 overflow-hidden shadow-2xl shadow-indigo-500/30">
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop' }}
                                style={{ width: '100%', height: '100%' }}
                            />
                        </View>
                        <TouchableOpacity className="absolute bottom-0 right-0 bg-indigo-600 w-10 h-10 rounded-full items-center justify-center border-4 border-white dark:border-slate-950 shadow-lg">
                            <Ionicons name="camera" size={18} color="white" />
                        </TouchableOpacity>
                    </View>

                    <Text className="text-slate-900 dark:text-white text-2xl font-bold mt-4">Adhy S.</Text>
                    <Text className="text-slate-500 font-medium">Digital Nomad | Photographer</Text>

                    <View className="flex-row mt-8 bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 w-full justify-between">
                        <View className="items-center flex-1 border-r border-slate-200 dark:border-slate-800">
                            <Text className="text-indigo-600 dark:text-indigo-400 text-xl font-bold">24</Text>
                            <Text className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Visited</Text>
                        </View>
                        <View className="items-center flex-1 border-r border-slate-200 dark:border-slate-800">
                            <Text className="text-indigo-600 dark:text-indigo-400 text-xl font-bold">1.2k</Text>
                            <Text className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Miles</Text>
                        </View>
                        <View className="items-center flex-1">
                            <Text className="text-indigo-600 dark:text-indigo-400 text-xl font-bold">8</Text>
                            <Text className="text-slate-500 text-xs font-bold uppercase tracking-tighter">Badges</Text>
                        </View>
                    </View>
                </View>

                {/* Settings Section */}
                <View className="px-6 pb-20">
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-4">Settings</Text>

                    <View className="bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800">
                        {SETTINGS_OPTIONS.map((option, index) => (
                            <View key={option.label}>
                                <TouchableOpacity
                                    activeOpacity={0.7}
                                    onPress={() => {
                                        if (option.type === 'toggle') toggleColorScheme();
                                        if (option.path) {
                                            // @ts-ignore
                                            navigation.navigate(option.path);
                                        }
                                    }}
                                    className="flex-row items-center justify-between p-5"
                                >
                                    <View className="flex-row items-center">
                                        <View className="bg-white dark:bg-slate-800 w-10 h-10 rounded-xl items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
                                            <Ionicons name={option.icon as any} size={20} color="#6366f1" />
                                        </View>
                                        <Text className="text-slate-900 dark:text-white font-semibold ml-4">
                                            {option.label}
                                        </Text>
                                    </View>

                                    {option.type === 'toggle' ? (
                                        <Switch
                                            value={colorScheme === 'dark'}
                                            onValueChange={toggleColorScheme}
                                            trackColor={{ false: '#e2e8f0', true: '#818cf8' }}
                                            thumbColor={colorScheme === 'dark' ? '#4f46e5' : '#ffffff'}
                                        />
                                    ) : (
                                        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                                    )}
                                </TouchableOpacity>
                                {index < SETTINGS_OPTIONS.length - 1 && (
                                    <View className="h-[1px] bg-slate-100 dark:bg-slate-800 mx-5" />
                                )}
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity className="mt-8 flex-row items-center justify-center p-5 bg-rose-50 dark:bg-rose-900/10 rounded-2xl border border-rose-100 dark:border-rose-900/30">
                        <Ionicons name="log-out-outline" size={20} color="#f43f5e" />
                        <Text className="text-rose-600 font-bold ml-2 text-lg">Sign Out</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
