import AsyncStorage from "@react-native-async-storage/async-storage";

export const login = async (token: string): Promise<void> => {
    await AsyncStorage.setItem("token", token);
};

export const logout = async (): Promise<void> => {
    await AsyncStorage.removeItem("token");
};

export const isAuthenticated = async (): Promise<boolean> => {
    const token = await AsyncStorage.getItem("token");
    return !!token;
};
