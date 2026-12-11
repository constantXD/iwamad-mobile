import { AuthProvider } from '../src/context/AuthContext';
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const queryClient = new QueryClient();

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
      <Stack
          screenOptions={{
            headerStyle: { backgroundColor: "#ffffff" },
            headerTintColor: "#000000",
            headerTitleStyle: { fontWeight: "bold" },
          }}
        >
          <Stack.Screen name="index" options={{ title: "Home" }} />
          <Stack.Screen name="events/index" options={{ title: "Events" }} />
          <Stack.Screen
            name="events/[id]"
            options={{ title: "Event Details" }}
          />
          <Stack.Screen name="+not-found" options={{ title: "Not Found" }} />
          <Stack.Screen name="login" options={{ title: 'Sign in' }} />
        <Stack.Screen name="account" options={{ title: 'Account' }} />
      </Stack>
    </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
