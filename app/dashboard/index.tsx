import { useRouter } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";
import { logout } from "../../lib/auth";

export default function Dashboard() {
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace("/");
    };

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 22, marginBottom: 16 }}>Dashboard Area</Text>
            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
}
