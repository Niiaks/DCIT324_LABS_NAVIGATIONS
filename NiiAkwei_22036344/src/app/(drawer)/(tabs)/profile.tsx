import { useProfile } from "@/context/ProfileContext";
import { router } from "expo-router";
import { Button, Text } from "react-native";

export default function ProfileSummary() {
  const { profile } = useProfile();

  return (
    <>
      <Text>{profile.name}</Text>
      <Text>{profile.index}</Text>
      <Text>{profile.programme}</Text>
      <Text>{profile.level}</Text>

      <Button
        title="Edit Profile"
        onPress={() => router.push("/edit-profile")}
      />
    </>
  );
}
