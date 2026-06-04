import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        {/* Splash Screen */}
        <Stack.Screen name="index" />
        
        {/* Auth Folder - nested layout handles all auth routes */}
        <Stack.Screen name="auth" />
        
        {/* Patient Folder - nested layout handles all patient routes */}
        <Stack.Screen name="patient" />
        
        {/* Doctor Folder - nested layout handles all doctor routes */}
        <Stack.Screen name="doctor" />
      </Stack>
    </SafeAreaProvider>
  );
}