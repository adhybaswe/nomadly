import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useNavigation, useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const CATEGORIES = ['All', 'Mountains', 'Coastal', 'Forest', 'Heritage', 'Desert'];

const DESTINATIONS = [
  {
    id: '1',
    title: 'The Blue Lagoon',
    location: 'Reykjanes, Iceland',
    image: 'https://images.unsplash.com/photo-1520637102912-2df6bb2aadad?q=80&w=800&auto=format&fit=crop',
    rating: 4.8,
    category: 'Coastal',
    price: '$250',
    color: 'bg-blue-200 dark:bg-blue-900/40'
  },
  {
    id: '2',
    title: 'Mount Fuji',
    location: 'Honshu, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    category: 'Mountains',
    price: '$180',
    color: 'bg-slate-200 dark:bg-slate-800'
  },
  {
    id: '3',
    title: 'Bali Forest',
    location: 'Ubud, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    rating: 4.7,
    category: 'Forest',
    price: '$120',
    color: 'bg-green-200 dark:bg-green-900/40'
  },
  {
    id: '4',
    title: 'Petra City',
    location: 'Ma\'an, Jordan',
    image: 'https://images.unsplash.com/photo-1579606155684-033559389f41?q=80&w=800&auto=format&fit=crop',
    rating: 4.9,
    category: 'Heritage',
    price: '$210',
    color: 'bg-orange-200 dark:bg-orange-900/40'
  }
];

export default function HomeScreen() {
  const router = useRouter(); // Keep for static navs if needed, or fully switch.
  const navigation = useNavigation();
  const { colorScheme, toggleColorScheme } = useColorScheme();
  const [activeCategory, setActiveCategory] = useState('All');

  const navigateToDetail = (id: string) => {
    // @ts-ignore
    navigation.navigate('details/[id]', { id });
  };

  const navigateToNotifications = () => {
    // @ts-ignore
    navigation.navigate('notifications');
  };

  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-slate-950">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header Section */}
        <View className="px-6 pt-4 flex-row justify-between items-center">
          <View>
            <Text className="text-slate-400 dark:text-slate-500 text-sm font-medium uppercase tracking-widest">
              Explore
            </Text>
            <Text className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">
              Nomadly.
            </Text>
          </View>
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={navigateToNotifications}
              className="bg-slate-100 dark:bg-slate-900 w-12 h-12 rounded-full items-center justify-center border border-slate-200 dark:border-slate-800"
            >
              <View className="relative">
                <Ionicons name="notifications-outline" size={22} color={colorScheme === 'dark' ? '#ffffff' : '#1e293b'} />
                <View className="absolute top-0 right-0 w-2.5 h-2.5 bg-indigo-600 rounded-full border-2 border-slate-100 dark:border-slate-900" />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={toggleColorScheme}
              className="bg-slate-100 dark:bg-slate-900 w-12 h-12 rounded-full items-center justify-center border border-slate-200 dark:border-slate-800"
            >
              <Ionicons
                name={colorScheme === 'dark' ? 'sunny' : 'moon-sharp'}
                size={22}
                color={colorScheme === 'dark' ? '#fbbf24' : '#1e293b'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View className="px-6 mt-6">
          <View className="flex-row items-center bg-slate-100 dark:bg-slate-900 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 focus:border-indigo-500">
            <Ionicons name="search" size={20} color="#94a3b8" />
            <TextInput
              placeholder="Find your hidden gem..."
              placeholderTextColor="#94a3b8"
              className="ml-3 flex-1 text-slate-800 dark:text-slate-200 font-medium"
            />
          </View>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 20 }}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              className="mr-4 px-6 py-3 rounded-2xl"
              style={[
                activeCategory === cat ? (colorScheme === 'dark' ? styles.catActiveDark : styles.catActiveLight) : (colorScheme === 'dark' ? styles.catInactiveDark : styles.catInactiveLight)
              ]}
            >
              <Text style={[
                styles.catText,
                activeCategory === cat ? (colorScheme === 'dark' ? styles.textActiveDark : styles.textActiveLight) : styles.textInactive
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <View className="px-6 flex-row justify-between items-end mb-4">
          <Text className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">
            Featured
          </Text>
          <TouchableOpacity>
            <Text className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
              View all
            </Text>
          </TouchableOpacity>
        </View>

        {/* Destination Cards */}
        <View className="px-6 gap-y-6 mb-10">
          {DESTINATIONS.filter(d => activeCategory === 'All' || d.category === activeCategory).map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.9}
              onPress={() => navigateToDetail(item.id)}
              className={`relative rounded-3xl overflow-hidden shadow-xl shadow-black/5 dark:shadow-none ${item.color} border border-slate-100 dark:border-slate-800`}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: '100%', height: 280, backgroundColor: 'transparent' }}
                contentFit="cover"
                transition={500}
                cachePolicy="disk"
              />

              {/* Overlay Content */}
              <View className="absolute bottom-0 left-0 right-0 p-6 bg-slate-900/40 backdrop-blur-md">
                <View className="flex-row justify-between items-end">
                  <View className="flex-1">
                    <Text className="text-white text-2xl font-bold mb-1 shadow-black/20 shadow-sm">
                      {item.title}
                    </Text>
                    <View className="flex-row items-center">
                      <Ionicons name="location-outline" size={14} color="#e2e8f0" />
                      <Text className="text-slate-200 text-sm ml-1 font-medium">
                        {item.location}
                      </Text>
                    </View>
                  </View>
                  <View className="items-end">
                    <View className="bg-white/20 px-3 py-1 rounded-full flex-row items-center mb-1">
                      <Ionicons name="star" size={12} color="#fbbf24" />
                      <Text className="text-white text-xs font-bold ml-1">{item.rating}</Text>
                    </View>
                    <Text className="text-white text-lg font-bold">
                      {item.price}<Text className="text-sm font-normal text-slate-300">/day</Text>
                    </Text>
                  </View>
                </View>
              </View>

              {/* Like Button */}
              <TouchableOpacity className="absolute top-4 right-4 bg-white/20 w-10 h-10 rounded-full items-center justify-center backdrop-blur-lg border border-white/30">
                <Ionicons name="heart-outline" size={20} color="white" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  catActiveLight: {
    backgroundColor: '#0f172a', // slate-900
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  catActiveDark: {
    backgroundColor: '#4f46e5', // indigo-600
  },
  catInactiveLight: {
    backgroundColor: '#f1f5f9', // slate-100
  },
  catInactiveDark: {
    backgroundColor: '#0f172a', // slate-900
  },
  catText: {
    fontWeight: '600',
  },
  textActiveLight: {
    color: '#ffffff',
  },
  textActiveDark: {
    color: '#ffffff',
  },
  textInactive: {
    color: '#64748b', // slate-500
  }
});
