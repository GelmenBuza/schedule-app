import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ThemeProvider} from "@/context/ThemeContext";

export default function RootLayout() {
    return (
        <ThemeProvider>
            <SafeAreaProvider>
                <StatusBar style="auto"/>
                <Stack
                    screenOptions={{}}
                >
                    <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
                </Stack>
            </SafeAreaProvider>
        </ThemeProvider>
    );
}