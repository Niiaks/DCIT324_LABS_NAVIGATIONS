import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Welcome() {
  return (
    <View>
      <Text>Campus Connect</Text>

      <Button title="Get started" onPress={() => router.push("/(drawer)")} />
    </View>
  );
}
