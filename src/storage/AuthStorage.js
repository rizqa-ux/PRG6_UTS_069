// src/storage/AuthStorage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user_session';

export const saveUser = async (username) => {
    await AsyncStorage.setItem(USER_KEY, username);
};

export const getUser = async () => {
    return await AsyncStorage.getItem(USER_KEY);
};

export const removeUser = async () => {
    await AsyncStorage.removeItem(USER_KEY);
};