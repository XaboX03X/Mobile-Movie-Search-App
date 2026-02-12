// services/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_MOVIES_KEY = 'saved_movies';

export const getSavedMovies = async () => {
    try {
        const movies = await AsyncStorage.getItem(SAVED_MOVIES_KEY);
        return movies ? JSON.parse(movies) : [];
    } catch (error) {
        console.error("Error getting saved movies", error);
        return [];
    }
};

export const toggleSaveMovie = async (movie: any) => {
    try {
        const savedMovies = await getSavedMovies();
        const isSaved = savedMovies.some((m: any) => m.id === movie.id);

        let newSavedMovies;
        if (isSaved) {
            // Remove it
            newSavedMovies = savedMovies.filter((m: any) => m.id !== movie.id);
        } else {
            // Add it
            newSavedMovies = [...savedMovies, movie];
        }

        await AsyncStorage.setItem(SAVED_MOVIES_KEY, JSON.stringify(newSavedMovies));
        return !isSaved; // Returns true if it was just saved, false if removed
    } catch (error) {
        console.error("Error toggling saved movie", error);
        return false;
    }
};

export const checkIfMovieSaved = async (movieId: number) => {
    try {
        const savedMovies = await getSavedMovies();
        return savedMovies.some((m: any) => m.id === movieId);
    } catch (error) {
        return false;
    }
};