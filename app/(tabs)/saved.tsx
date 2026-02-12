import { View, Text, Image, FlatList } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { getSavedMovies } from '@/services/storage';
import MovieCard from '@/components/MovieCard';
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";

const Saved = () => {
    const [savedMovies, setSavedMovies] = useState([]);

    useFocusEffect(
        useCallback(() => {
            const fetchSaved = async () => {
                const movies = await getSavedMovies();
                setSavedMovies(movies);
            };
            fetchSaved();
        }, [])
    );

    return (
        <View className="flex-1 bg-primary">
            <Image
                source={images.bg}
                className="absolute w-full z-0 flex-1"
                resizeMode="cover"
            />

            <FlatList
                data={savedMovies}
                keyExtractor={(item: any) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                    justifyContent: 'flex-start',
                    gap: 16,
                    marginVertical: 10,
                    paddingHorizontal: 20
                }}
                contentContainerStyle={{ paddingBottom: 100 }}
                ListHeaderComponent={
                    <View className="px-5 mt-20 mb-5">
                        <Image source={icons.logo} className="w-12 h-10 mx-auto mb-5" />
                        <Text className="text-2xl text-white font-bold mt-5 mb-2">Saved Movies</Text>
                    </View>
                }
                ListEmptyComponent={
                    <View className="flex-1 justify-center items-center mt-20 px-5">
                        <Text className="text-light-200 text-lg text-center">
                            You haven't saved any movies yet. Go explore!
                        </Text>
                    </View>
                }
                renderItem={({ item }) => <MovieCard movie={item} />}
            />
        </View>
    );
}

export default Saved;