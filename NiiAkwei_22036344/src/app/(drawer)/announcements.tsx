import { announcements as announcement } from "@/data/announcements";
import { FlatList, Text, View } from "react-native";

const announcements = () => {
  return (
    <View>
      <FlatList
        data={announcement}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Text>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default announcements;
