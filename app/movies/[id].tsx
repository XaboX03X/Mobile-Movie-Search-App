import { View, Text, ScrollView, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import useFetch from "@/services/useFetch";
import { fetchMovieDetails } from "@/services/api";
import { icons } from "@/constants/icons";
import { checkIfMovieSaved, toggleSaveMovie } from '@/services/storage';

interface MovieInfoProps {
    label: string;
    value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
    <View className="flex-col items-start justify-center mt-5">
        <Text className="text-light-200 font-normal text-sm">{label}</Text>
        <Text className="text-light-100 font-bold text-sm mt-2">{value || 'N/A'}</Text>
    </View>
)

const MovieDetails = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const [isSaved, setIsSaved] = useState(false);

    const fetchMovieFunction = useCallback(async () => {
        if (!id) return null;
        return await fetchMovieDetails(id as string);
    }, [id]);

    const { data: movie, loading, error } = useFetch(fetchMovieFunction);

    useEffect(() => {
        if (movie) {
            checkIfMovieSaved(movie.id).then((status) => setIsSaved(status));
        }
    }, [movie]);

    const handleSaveToggle = async () => {
        if (!movie) return;
        const newStatus = await toggleSaveMovie(movie);
        setIsSaved(newStatus);
    };

    if (loading) return <View className="flex-1 bg-primary justify-center items-center"><ActivityIndicator size="large" color="#0000ff" /></View>;
    if (error) return <View className="flex-1 bg-primary justify-center items-center"><Text className="text-white">Error: {error.message}</Text></View>;

    return (
        <View className="bg-primary flex-1">
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {movie && (
                    <View>
                        <Image
                            source={{ uri: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://placehold.co/600x400/1a1a1a/ffffff.png' }}
                            className="w-full h-[500px]"
                            resizeMode="stretch"
                        />

                        {/* FIXED: Using inline styles to force the Save Button to the Top Right */}
                        <TouchableOpacity
                            onPress={handleSaveToggle}
                            style={{
                                position: 'absolute',
                                top: 50,
                                right: 20,
                                zIndex: 100,
                                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                                padding: 12,
                                borderRadius: 999
                            }}
                        >
                            <Image
                                source={icons.save}
                                className="size-6"
                                tintColor={isSaved ? "#8247FF" : "#ffffff"}
                            />
                        </TouchableOpacity>

                        <View className="flex-col items-start justify-center mt-5 px-5">
                            <Text className="text-white text-3xl font-bold">{movie.title}</Text>
                            <View className="flex-row items-center gap-x-2 mt-2">
                                <Text className="text-white text-sm">{movie?.release_date?.split('-')[0]}</Text>
                                <Text className="text-white text-sm">•</Text>
                                <Text className="text-white text-sm">{movie?.runtime}m</Text>
                            </View>
                            <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
                                <Image source={icons.star} className="size-4" />
                                <Text className="text-white font-bold text-sm">{Math.round(movie?.vote_average ?? 0)}/10</Text>
                                <Text className="text-light-200 text-sm">({movie?.vote_count} votes)</Text>
                            </View>

                            <MovieInfo label="Overview" value={movie?.overview} />
                            <MovieInfo label="Genres" value={movie?.genres?.map((g: any) => g.name).join(' • ') || 'N/A'} />
                            <View className="flex flex-row justify-between w-full pr-10">
                                <MovieInfo label="Budget" value={`$${((movie?.budget || 0) / 1_000_000).toFixed(1)} million`} />
                                <MovieInfo label="Revenue" value={`$${((movie?.revenue || 0) / 1_000_000).toFixed(1)} million`} />
                            </View>
                            <MovieInfo label="Production Companies" value={movie?.production_companies?.map((c: any) => c.name).join(' • ') || 'N/A'} />
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* FIXED: Added 'transform: [{ rotate: "180deg" }]' to make the arrow point left! */}
            <TouchableOpacity
                onPress={() => router.back()}
                style={{ position: 'absolute', bottom: 50, left: 20, right: 20, backgroundColor: '#8247FF' }}
                className="rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
            >
                <Image
                    source={icons.arrow}
                    className="size-5 mr-2"
                    tintColor="#fff"
                    style={{ transform: [{ rotate: '180deg' }] }}
                />
                <Text className="text-white font-semibold text-base">Go back</Text>
            </TouchableOpacity>
        </View>
    )
}

export default MovieDetails;