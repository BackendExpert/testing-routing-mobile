import { useRouter } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";
import { login } from "../../lib/auth";

export default function Login() {
    const router = useRouter();

    const handleLogin = async () => {
        await login("demo-token-123");
        router.replace("/dashboard");
    };

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 22, marginBottom: 20 }}>Login Screen</Text>
            <Button title="Sign In" onPress={handleLogin} />
        </View>
    );
}
