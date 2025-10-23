import { Stack } from "expo-router";
import { StatusBar } from "react-native";

export default function RoutesLayout() {
  return (
    <>
      <StatusBar backgroundColor="#0A1628" barStyle="light-content" />
      <Stack 
      initialRouteName="index"
        screenOptions={{ 
          headerShown: false,
          statusBarStyle: 'light',
          contentStyle: { backgroundColor: '#0A1628' } 
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen 
          name="(home)/dashboard" 
          options={{ 
            title: 'Dashboard',
            headerShown: true,
            headerStyle: {
              backgroundColor: '#0A1628',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              color: 'white',
            },
            

          }}
        />
      </Stack>
    </>
  );
}