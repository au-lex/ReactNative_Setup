
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Text, ActivityIndicator } from 'react-native';
import 'react-native-reanimated';

export default function RootLayout() {
  const [loaded] = useFonts({
    'bold': require('../assets/fonts/Poppins-Bold.ttf'),
    'medium': require('../assets/fonts/Poppins-Medium.ttf'),
    'semibold': require('../assets/fonts/Poppins-SemiBold.ttf'),
    'regular': require('../assets/fonts/Poppins-Light.ttf'),
    
  });

  if (!loaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  return (
 
     <>


      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
 
    
        
        {/* Authentication screens */}
        {/* <Stack.Screen name="login/Login" options={{ headerShown: false }} /> */}
        {/* <Stack.Screen name="signup/Signup" options={{ headerShown: false }} /> */}
        
        {/* Main app screens */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        

        
        {/* 404 screen should be last */}
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />

    </>
  );
}