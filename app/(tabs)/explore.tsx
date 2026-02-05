import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useNavigation, useRouter } from 'expo-router'; // Keep useRouter if needed for static, but use nav for internal
import { useColorScheme } from 'nativewind';
import React from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SAVED_ITEMS = [
  {
    id: '2',
    title: 'Mount Fuji',
    location: 'Honshu, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    category: 'Mountains',
    color: 'bg-slate-200 dark:bg-slate-800'
  },
  {
    id: '4',
    title: 'Petra City',
    location: "Ma'an, Jordan",
    image: 'https://images.unsplash.com/photo-1579606155684-033559389f41?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    category: 'Heritage',
    color: 'bg-orange-200 dark:bg-orange-900/40'
  }
];

export default function VaultScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { colorScheme } = useColorScheme();

  const navigateToDetail = (id: string) => {
    // @ts-ignore
    navigation.navigate('details/[id]', { id });
  };

  const navigateToHome = () => {
    // @ts-ignore
    navigation.navigate('index');
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-slate-950">
      <View className="px-6 pt-4 pb-2 border-b border-slate-50 dark:border-slate-900">
        <Text className="text-slate-900 dark:text-white text-3xl font-extrabold tracking-tight">
          Your Vault.
        </Text>
        <Text className="text-slate-500 dark:text-slate-400 font-medium">
          {SAVED_ITEMS.length} destinations saved
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24 }}
      >
        {SAVED_ITEMS.length === 0 ? (
          <View className="flex-1 items-center justify-center py-20">
            <View className="bg-slate-100 dark:bg-slate-900 p-8 rounded-full mb-6">
              <Ionicons name="bookmark-outline" size={48} color="#94a3b8" />
            </View>
            <Text className="text-slate-900 dark:text-white text-xl font-bold mb-2 text-center">
              Your vault is empty
            </Text>
            <Text className="text-slate-500 text-center px-10">
              Start exploring and save your favorite hidden gems here.
            </Text>
            <TouchableOpacity
              onPress={navigateToHome}
              className="mt-8 bg-indigo-600 px-8 py-4 rounded-2xl shadow-lg shadow-indigo-500/30"
            >
              <Text className="text-white font-bold">Start Exploring</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="gap-6">
            {SAVED_ITEMS.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => navigateToDetail(item.id)}
                className="flex-row bg-slate-50 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800"
              >
                <View className={`w-32 h-32 ${item.color}`}>
                  <Image
                    source={{ uri: item.image }}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                    transition={400}
                  />
                </View>
                <View className="flex-1 p-4 justify-between">
                  <View>
                    <View className="flex-row justify-between items-start">
                      <Text className="text-slate-900 dark:text-white text-lg font-bold flex-1" numberOfLines={1}>
                        {item.title}
                      </Text>
                      <TouchableOpacity className="ml-2">
                        <Ionicons name="bookmark" size={20} color="#6366f1" />
                      </TouchableOpacity>
                    </View>
                    <View className="flex-row items-center mt-1">
                      <Ionicons name="location-outline" size={12} color="#94a3b8" />
                      <Text className="text-slate-500 dark:text-slate-400 text-xs ml-1 font-medium" numberOfLines={1}>
                        {item.location}
                      </Text>
                    </View>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <View className="bg-white dark:bg-slate-800 px-2 py-1 rounded-lg border border-slate-100 dark:border-slate-700 flex-row items-center">
                      <Ionicons name="star" size={10} color="#fbbf24" />
                      <Text className="text-slate-900 dark:text-white text-[10px] font-bold ml-1">{item.rating}</Text>
                    </View>
                    <Text className="text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-tighter">
                      See Details
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
