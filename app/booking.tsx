import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useNavigation } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function BookingScreen() {
    const navigation = useNavigation();
    const params = useLocalSearchParams();
    const { colorScheme } = useColorScheme();
    const [guests, setGuests] = useState(1);
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    const onChangeDate = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    // Mock data - in real app would come from params or API
    const destination = {
        title: params.title || 'The Blue Lagoon',
        price: parseInt((params.price as string)?.replace('$', '') || '250'),
        image: params.image || 'https://images.unsplash.com/photo-1520637102912-2df6bb2aadad?q=80&w=800&auto=format&fit=crop',
        location: params.location || 'Reykjanes, Iceland'
    };

    const total = destination.price * guests;
    const serviceFee = Math.round(total * 0.12);
    const grandTotal = total + serviceFee;

    const handleBooking = () => {
        Alert.alert(
            "Booking Confirmed!",
            `You're going to ${destination.title}! Check your email for details.`,
            [
                {
                    text: "Awesome",
                    onPress: () => {
                        // @ts-ignore
                        navigation.navigate('index');
                    }
                }
            ]
        );
    };

    return (
        <View className="flex-1 bg-white dark:bg-slate-950">
            <Stack.Screen options={{
                title: 'Confirm Booking',
                headerShown: true,
                headerBackTitle: 'Back',
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colorScheme === 'dark' ? '#020617' : '#ffffff' },
                headerTitleStyle: { color: colorScheme === 'dark' ? '#ffffff' : '#0f172a' },
            }} />

            <StatusBar
                style={Platform.OS === 'ios' ? 'light' : colorScheme === 'dark' ? 'light' : 'dark'}
                backgroundColor={colorScheme === 'dark' ? '#020617' : '#ffffff'}
                translucent={false}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>

                    {/* Trip Summary Card */}
                    <View className="bg-slate-50 dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 flex-row mb-8">
                        <Image
                            source={{ uri: destination.image as string }}
                            style={{ width: 80, height: 80, borderRadius: 16 }}
                            contentFit="cover"
                        />
                        <View className="ml-4 flex-1 justify-center">
                            <Text className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Trip to</Text>
                            <Text className="text-slate-900 dark:text-white text-lg font-bold mb-1">{destination.title}</Text>
                            <Text className="text-slate-500 text-sm" numberOfLines={1}>{destination.location}</Text>
                        </View>
                    </View>

                    {/* Booking Details Form */}
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-6">Your Details</Text>

                    <View className="gap-5 mb-8">
                        <View>
                            <Text className="text-slate-500 dark:text-slate-400 font-medium mb-2 ml-1">Full Name</Text>
                            <TextInput
                                defaultValue="Adhy S."
                                className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold"
                            />
                        </View>

                        <View className="flex-row gap-4">
                            <View className="flex-1">
                                <Text className="text-slate-500 dark:text-slate-400 font-medium mb-2 ml-1">Date</Text>
                                <TouchableOpacity
                                    onPress={() => setShowDatePicker(true)}
                                    className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex-row items-center justify-between"
                                >
                                    <Text className="text-slate-900 dark:text-white font-semibold">
                                        {date.toLocaleDateString()}
                                    </Text>
                                    <Ionicons name="calendar-outline" size={20} color="#6366f1" />
                                </TouchableOpacity>

                                {Platform.OS === 'android' && showDatePicker && (
                                    <DateTimePicker
                                        value={date}
                                        mode="date"
                                        display="default"
                                        onChange={(event, selectedDate) => {
                                            setShowDatePicker(false);
                                            if (selectedDate) setDate(selectedDate);
                                        }}
                                        minimumDate={new Date()}
                                    />
                                )}

                                {Platform.OS === 'ios' && (
                                    <Modal
                                        transparent={true}
                                        animationType="fade"
                                        visible={showDatePicker}
                                        onRequestClose={() => setShowDatePicker(false)}
                                    >
                                        <View className="flex-1 justify-end bg-black/50">
                                            <TouchableOpacity
                                                style={{ flex: 1 }}
                                                onPress={() => setShowDatePicker(false)}
                                            />
                                            <View className="bg-white dark:bg-slate-900 pb-8 rounded-t-3xl overflow-hidden">
                                                <View className="flex-row justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                                                    <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                                                        <Text className="text-slate-500 font-medium">Cancel</Text>
                                                    </TouchableOpacity>
                                                    <Text className="font-bold text-slate-900 dark:text-white">Select Date</Text>
                                                    <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                                                        <Text className="text-indigo-600 font-bold">Done</Text>
                                                    </TouchableOpacity>
                                                </View>
                                                <View className="items-center">
                                                    <DateTimePicker
                                                        value={date}
                                                        mode="date"
                                                        display="inline"
                                                        onChange={(event, selectedDate) => {
                                                            if (selectedDate) setDate(selectedDate);
                                                        }}
                                                        minimumDate={new Date()}
                                                        style={{ height: 320, width: 320 }}
                                                        themeVariant={colorScheme as any}
                                                    />
                                                </View>
                                            </View>
                                        </View>
                                    </Modal>
                                )}
                            </View>

                            <View className="flex-1">
                                <Text className="text-slate-500 dark:text-slate-400 font-medium mb-2 ml-1">Guests</Text>
                                <View className="bg-slate-50 dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 flex-row items-center justify-between">
                                    <TouchableOpacity
                                        onPress={() => setGuests(Math.max(1, guests - 1))}
                                        className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl items-center justify-center shadow-sm"
                                    >
                                        <Ionicons name="remove" size={20} color={colorScheme === 'dark' ? 'white' : 'black'} />
                                    </TouchableOpacity>
                                    <Text className="text-slate-900 dark:text-white font-bold text-lg">{guests}</Text>
                                    <TouchableOpacity
                                        onPress={() => setGuests(guests + 1)}
                                        className="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl items-center justify-center shadow-sm"
                                    >
                                        <Ionicons name="add" size={20} color={colorScheme === 'dark' ? 'white' : 'black'} />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    </View>

                    {/* Payment Summary */}
                    <Text className="text-slate-900 dark:text-white text-xl font-bold mb-6">Payment Summary</Text>
                    <View className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 gap-4">
                        <View className="flex-row justify-between">
                            <Text className="text-slate-500 text-base">${destination.price} x {guests} guests</Text>
                            <Text className="text-slate-900 dark:text-white font-semibold text-base">${total}</Text>
                        </View>
                        <View className="flex-row justify-between">
                            <Text className="text-slate-500 text-base">Service fee</Text>
                            <Text className="text-slate-900 dark:text-white font-semibold text-base">${serviceFee}</Text>
                        </View>
                        <View className="h-[1px] bg-slate-200 dark:bg-slate-800 my-1" />
                        <View className="flex-row justify-between items-center">
                            <Text className="text-slate-900 dark:text-white font-bold text-lg">Total</Text>
                            <Text className="text-indigo-600 dark:text-indigo-400 font-extrabold text-2xl">${grandTotal}</Text>
                        </View>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* Sticky Bottom Bar */}
            <View className="absolute bottom-0 w-full bg-white/90 dark:bg-slate-950/90 p-5 px-6 border-t border-slate-100 dark:border-slate-900 pb-10 blur-xl">
                <TouchableOpacity
                    onPress={handleBooking}
                    className="w-full bg-indigo-600 py-4 rounded-2xl shadow-lg shadow-indigo-500/40 active:scale-95 transition-transform flex-row justify-center items-center"
                >
                    <Ionicons name="card-outline" size={20} color="white" style={{ marginRight: 8 }} />
                    <Text className="text-white text-lg font-bold text-center">Pay ${grandTotal}</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}
