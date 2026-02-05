import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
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

export default function AboutScreen() {
    const { colorScheme } = useColorScheme();

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <Stack.Screen options={{
                title: 'About Nomadly',
                headerShown: true,
                headerBackTitle: 'Back',
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colorScheme === 'dark' ? '#020617' : '#ffffff' },
                headerTitleStyle: { color: colorScheme === 'dark' ? '#ffffff' : '#0f172a' },
            }} />
            <StatusBar
                key={`about-${colorScheme}`}
                style={Platform.OS === 'ios' ? 'light' : colorScheme === 'dark' ? 'light' : 'dark'}
                backgroundColor={colorScheme === 'dark' ? '#020617' : '#ffffff'}
                translucent={false}
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24, paddingBottom: 50 }}>

                {/* Hero Section */}
                <View className="items-center mb-12 mt-4">
                    <View className="bg-indigo-600 w-24 h-24 rounded-[32px] items-center justify-center shadow-xl shadow-indigo-500/30 mb-6 rotate-3">
                        <Text className="text-white text-4xl font-extrabold tracking-tighter">N.</Text>
                    </View>
                    <Text className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight mb-2">Nomadly.</Text>
                    <Text className="text-slate-500 font-medium text-center px-8 leading-6">
                        Discovering the world's hidden gems, one journey at a time.
                    </Text>
                </View>

                {/* Our Mission */}
                <View className="mb-10">
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-4">Our Mission</Text>
                    <Text className="text-slate-500 dark:text-slate-400 leading-7 text-base">
                        Nomadly was born from a simple idea: the best travel experiences aren't found in guidebooks. They are found in the whispers of locals, the hidden paths, and the untouched landscapes. We aim to connect modern explorers with these unique destinations.
                    </Text>
                </View>

                {/* The Team Grid */}
                <View className="mb-10">
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-6">Meet the Team</Text>
                    <View className="flex-row gap-4">
                        {[1, 2, 3].map((i) => (
                            <View key={i} className="items-center flex-1">
                                <View className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800 mb-3 overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm">
                                    <Image
                                        source={{ uri: `https://images.unsplash.com/photo-${i === 1 ? '1535713875002-d1d0cf377fde' : i === 2 ? '1494790108377-be9c29b29330' : '1527980965255-d3b416303d12'}?q=80&w=200&auto=format&fit=crop` }}
                                        style={{ width: '100%', height: '100%' }}
                                    />
                                </View>
                                <Text className="text-slate-900 dark:text-white font-bold text-sm">
                                    {i === 1 ? 'Adhy' : i === 2 ? 'Sarah' : 'Mike'}
                                </Text>
                                <Text className="text-slate-400 text-[10px] font-bold uppercase">
                                    {i === 1 ? 'Founder' : i === 2 ? 'Design' : 'Tech'}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Social Links */}
                <View className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800">
                    <Text className="text-slate-900 dark:text-white font-bold mb-4 text-center">Join our Community</Text>
                    <View className="flex-row justify-center gap-6">
                        <TouchableOpacity className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm">
                            <Ionicons name="logo-instagram" size={24} color="#E1306C" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm">
                            <Ionicons name="logo-twitter" size={24} color="#1DA1F2" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white dark:bg-slate-800 p-3 rounded-xl shadow-sm">
                            <Ionicons name="logo-dribbble" size={24} color="#EA4C89" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="items-center mt-10">
                    <Text className="text-slate-300 dark:text-slate-700 font-bold text-xs uppercase tracking-widest">
                        Built with ❤️ in Bali
                    </Text>
                </View>

            </ScrollView>
        </View>
    );
}
