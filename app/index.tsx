import { Link, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Button, Text, View } from "react-native";
import { isAuthenticated } from "../lib/auth";

export default function Home() {
    const router = useRouter();

    useEffect(() => {
        (async () => {
            if (await isAuthenticated()) {
                router.replace("/dashboard");
            }
        })();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 16 }}>
                Welcome to Expo Router (TS)
            </Text>
            <Link href="/(auth)/login" asChild>
                <Button title="Go to Login" />
            </Link>
        </View>
    );
}
