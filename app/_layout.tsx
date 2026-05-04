import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="add-task" 
          options={{ 
            presentation: 'modal',
            animation: 'slide_from_bottom',
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="task-details" 
          options={{ 
            presentation: 'card',
            animation: 'slide_from_right',
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="completed" 
          options={{ 
            presentation: 'card',
            animation: 'slide_from_right',
            headerShown: false 
          }} 
        />
        {/* New Profile/Settings Screens */}
        <Stack.Screen 
          name="edit-profile" 
          options={{ 
            presentation: 'card',
            animation: 'slide_from_right',
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="settings" 
          options={{ 
            presentation: 'card',
            animation: 'slide_from_right',
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="security-center" 
          options={{ 
            presentation: 'card',
            animation: 'slide_from_right',
            headerShown: false 
          }} 
        />
      </Stack>
    </SafeAreaProvider>
  );
}