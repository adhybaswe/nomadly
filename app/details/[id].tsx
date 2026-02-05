import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React from 'react';
import {
    Dimensions,
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const DESTINATIONS = [
    {
        id: '1',
        title: 'The Blue Lagoon',
        location: 'Reykjanes, Iceland',
        image: 'https://images.unsplash.com/photo-1520637102912-2df6bb2aadad?q=80&w=800&auto=format&fit=crop',
        rating: 4.8,
        category: 'Coastal',
        price: '$250',
        description: 'The Blue Lagoon is a geothermal spa in southwestern Iceland. The spa is located in a lava field near Grindavík on the Reykjanes Peninsula, in a location favorable for geothermal power, and is supplied by water used in the nearby Svartsengi geothermal power station.',
        reviews: '1,240',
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
        description: 'Mount Fuji is an active volcano about 100 kilometers southwest of Tokyo. Commonly called "Fuji-san," it’s the country\'s tallest peak, at 3,776 meters. A sacred site for centuries, it\'s surrounded by five lakes.',
        reviews: '2,150',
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
        description: 'Ubud is a town on the Indonesian island of Bali in Ubud District, located amongst rice paddies and steep ravines in the central foothills of the Gianyar regency. Promoted as an arts and culture centre.',
        reviews: '980',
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
        description: 'Petra is a famous archaeological site in Jordan\'s southwestern desert. Dating to around 300 B.C., it was the capital of the Nabataean Kingdom. Accessed via a narrow canyon called Al Siq, it contains tombs and temples carved into pink sandstone cliffs.',
        reviews: '3,420',
        color: 'bg-orange-200 dark:bg-orange-900/40'
    }
];

export default function DetailScreen() {
    const { id } = useLocalSearchParams();
    const navigation = useNavigation();
    const { colorScheme } = useColorScheme();

    const destination = DESTINATIONS.find(d => d.id === id);

    if (!destination) return null;

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>

                {/* Full Screen Header Image */}
                <View style={{ width, height: height * 0.55 }} className={`relative ${destination.color}`}>
                    <Image
                        source={{ uri: destination.image }}
                        style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
                        contentFit="cover"
                        transition={500}
                        cachePolicy="disk"
                    />

                    {/* Back Button */}
                    <SafeAreaView className="absolute top-4 left-4">
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            className="bg-white/30 w-12 h-12 rounded-full items-center justify-center backdrop-blur-xl border border-white/40"
                        >
                            <Ionicons name="chevron-back" size={24} color="white" />
                        </TouchableOpacity>
                    </SafeAreaView>

                    {/* Top Right Buttons */}
                    <SafeAreaView className="absolute top-4 right-4 flex-row gap-3">
                        <TouchableOpacity className="bg-white/30 w-12 h-12 rounded-full items-center justify-center backdrop-blur-xl border border-white/40">
                            <Ionicons name="heart-outline" size={24} color="white" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white/30 w-12 h-12 rounded-full items-center justify-center backdrop-blur-xl border border-white/40">
                            <Ionicons name="share-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </SafeAreaView>

                    {/* Bottom Fade Gradient (Simulated with View) */}
                    <View className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-slate-950" />
                </View>

                {/* Content Section */}
                <View className="-mt-10 bg-white dark:bg-slate-950 rounded-t-[40px] px-8 pt-10 pb-44">
                    <View className="flex-row justify-between items-start mb-6">
                        <View className="flex-1 mr-4">
                            <Text className="text-slate-900 dark:text-white text-3xl font-bold mb-2">
                                {destination.title}
                            </Text>
                            <View className="flex-row items-center">
                                <Ionicons name="location" size={16} color="#4f46e5" />
                                <Text className="text-slate-500 dark:text-slate-400 text-sm ml-1 font-medium italic">
                                    {destination.location}
                                </Text>
                            </View>
                        </View>
                        <View className="bg-indigo-50 dark:bg-indigo-900/30 px-3 py-2 rounded-2xl items-center border border-indigo-100 dark:border-indigo-800">
                            <View className="flex-row items-center">
                                <Ionicons name="star" size={16} color="#fbbf24" />
                                <Text className="text-indigo-900 dark:text-indigo-200 font-bold ml-1">{destination.rating}</Text>
                            </View>
                            <Text className="text-indigo-400 dark:text-indigo-500 text-[10px] font-bold uppercase tracking-tighter">
                                {destination.reviews} Reviews
                            </Text>
                        </View>
                    </View>

                    {/* Info Chips */}
                    <View className="flex-row gap-3 mb-8">
                        <View className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-4 py-3 rounded-2xl flex-1 items-center">
                            <Ionicons name="time-outline" size={20} color="#6366f1" />
                            <Text className="text-slate-900 dark:text-white font-bold mt-1">4 Days</Text>
                            <Text className="text-slate-400 text-xs">Duration</Text>
                        </View>
                        <View className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-4 py-3 rounded-2xl flex-1 items-center">
                            <Ionicons name="thermometer-outline" size={20} color="#f43f5e" />
                            <Text className="text-slate-900 dark:text-white font-bold mt-1">24°C</Text>
                            <Text className="text-slate-400 text-xs">Temp</Text>
                        </View>
                        <View className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-4 py-3 rounded-2xl flex-1 items-center">
                            <Ionicons name="airplane-outline" size={20} color="#10b981" />
                            <Text className="text-slate-900 dark:text-white font-bold mt-1">Airport</Text>
                            <Text className="text-slate-400 text-xs">Reach in 2h</Text>
                        </View>
                    </View>

                    {/* Description */}
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-3">About</Text>
                    <Text className="text-slate-500 dark:text-slate-400 leading-7 text-base mb-8">
                        {destination.description}
                    </Text>

                    {/* Amenities or Tags */}
                    <View className="flex-row flex-wrap gap-2">
                        {['Free WiFi', 'Guided Tour', 'Photography', 'Camping'].map(tag => (
                            <View key={tag} className="bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700">
                                <Text className="text-slate-600 dark:text-slate-400 text-xs font-semibold">{tag}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Bottom Bar */}
            <View className="absolute bottom-0 left-0 right-0 p-8 bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800">
                <View className="flex-row items-center gap-6">
                    <View className="flex-1">
                        <Text className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-widest" numberOfLines={1}>Starting from</Text>
                        <Text className="text-indigo-600 dark:text-indigo-400 text-2xl font-bold" numberOfLines={1}>{destination.price}<Text className="text-slate-400 dark:text-slate-500 text-sm font-normal">/day</Text></Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => {
                            // @ts-ignore
                            navigation.navigate('booking', {
                                title: destination.title,
                                price: destination.price,
                                image: destination.image,
                                location: destination.location
                            });
                        }}
                        className="bg-indigo-600 h-14 px-8 rounded-[20px] items-center justify-center flex-row shadow-lg shadow-indigo-500/40"
                    >
                        <Text className="text-white font-bold text-lg mr-2">Book Now</Text>
                        <Ionicons name="arrow-forward" size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
