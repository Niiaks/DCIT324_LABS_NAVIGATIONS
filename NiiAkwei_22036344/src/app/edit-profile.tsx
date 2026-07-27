import { useProfile } from "@/context/ProfileContext";
import { router } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";

export default function EditProfileScreen() {
  const { profile, updateProfile } = useProfile();

  const [name, setName] = useState(profile.name);
  const [level, setLevel] = useState(profile.level);
  const [programme, setProgramme] = useState(profile.programme);

  const onSave = () => {
    updateProfile({ name, level, programme });
    router.back();
  };

  return (
    <View>
      <TextInput placeholder="Name" value={name} onChangeText={setName} />
      <TextInput placeholder="Level" value={level} onChangeText={setLevel} />
      <TextInput
        placeholder="Programme"
        value={programme}
        onChangeText={setProgramme}
      />
      <Button title="Save" onPress={onSave} />
    </View>
  );
}
