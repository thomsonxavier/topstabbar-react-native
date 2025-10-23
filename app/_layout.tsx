import { Stack } from "expo-router";
import { useState } from 'react';
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <StatusBar barStyle="light-content" backgroundColor="#0A1628" />
          <Stack screenOptions={{ headerShown: false }}>

          <Stack.Protected guard={!isAuthenticated}>
            <Stack.Screen name="index" />
          </Stack.Protected>

          <Stack.Protected guard={isAuthenticated}  > 
            <Stack.Screen name="(routes)" />
          </Stack.Protected>
          </Stack>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}