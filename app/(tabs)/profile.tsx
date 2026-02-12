import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { getSavedMovies } from '@/services/storage';
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

const Profile = () => {
    const [savedCount, setSavedCount] = useState(0);

    useFocusEffect(
        useCallback(() => {
            const fetchSavedCount = async () => {
                const movies = await getSavedMovies();
                setSavedCount(movies.length);
            };
            fetchSavedCount();
        }, [])
    );

    return (
        <View className="flex-1 bg-primary">
            <Image
                source={images.bg}
                className="absolute w-full z-0 flex-1"
                resizeMode="cover"
            />

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Header Profile Section */}
                <View className="items-center mt-20 px-5">
                    <Image source={icons.logo} className="w-12 h-10 mb-8" />

                    {/* Avatar Profile */}
                    <View className="relative">
                        <Image
                            source={{ uri: 'https://placehold.co/400x400/8247FF/FFFFFF/png?text=AM' }}
                            className="size-28 rounded-full border-4 border-[#8247FF]"
                        />
                    </View>

                    <Text className="text-white text-2xl font-bold mt-4">Abu Marwan</Text>
                    <Text className="text-light-200 text-sm mt-1">abu.marwan@developer.com</Text>
                </View>

                {/* Stats Row */}
                <View className="flex-row justify-center mt-8 px-5 gap-x-5">
                    <View className="bg-dark-100 rounded-2xl p-5 items-center w-[45%]">
                        <Text className="text-[#8247FF] text-3xl font-bold">{savedCount}</Text>
                        <Text className="text-light-200 font-medium mt-1">Saved Movies</Text>
                    </View>
                    <View className="bg-dark-100 rounded-2xl p-5 items-center w-[45%]">
                        <Text className="text-[#8247FF] text-3xl font-bold">12</Text>
                        <Text className="text-light-200 font-medium mt-1">Reviews</Text>
                    </View>
                </View>

                {/* Account Settings Menu */}
                <View className="mt-10 px-5">
                    <Text className="text-white text-lg font-bold mb-4">Account Settings</Text>

                    <TouchableOpacity className="flex-row items-center justify-between bg-dark-100 p-4 rounded-xl mb-3">
                        <View className="flex-row items-center gap-x-3">
                            <Image source={icons.person} className="size-5" tintColor="#A8B5DB" />
                            <Text className="text-white font-medium text-base">Edit Profile</Text>
                        </View>
                        <Image source={icons.arrow} className="size-4 rotate-180" tintColor="#A8B5DB" />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between bg-dark-100 p-4 rounded-xl mb-3">
                        <View className="flex-row items-center gap-x-3">
                            <Image source={icons.save} className="size-5" tintColor="#A8B5DB" />
                            <Text className="text-white font-medium text-base">App Preferences</Text>
                        </View>
                        <Image source={icons.arrow} className="size-4 rotate-180" tintColor="#A8B5DB" />
                    </TouchableOpacity>

                    {/* Logout Button */}
                    <TouchableOpacity className="flex-row items-center justify-center bg-red-500/10 p-4 rounded-xl mt-5 border border-red-500/30">
                        <Text className="text-red-500 font-bold text-base">Log Out</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default Profile;