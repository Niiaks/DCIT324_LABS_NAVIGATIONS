import { Stack } from "expo-router";
import { ProfileProvider } from "@/context/ProfileContext";

export default function Layout() {
  return (
    <ProfileProvider>
      <Stack>
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
      </Stack>
    </ProfileProvider>
  );
}
