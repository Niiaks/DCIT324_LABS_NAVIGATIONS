import { router } from "expo-router";
import { FlatList, Text, TouchableWithoutFeedback, View } from "react-native";
import { events } from "@/data/events";
const index = () => {
  return (
    <View className="flex-1">
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableWithoutFeedback
            onPress={() =>
              router.push({
                pathname: "/(drawer)/(tabs)/home/[id]",
                params: {
                  id: item.id,
                  title: item.title,
                  date: item.date,
                  description: item.description,
                },
              })
            }
          >
            <View>
              <Text>{item.title}</Text>
              <Text>{item.date}</Text>
            </View>
          </TouchableWithoutFeedback>
        )}
      />
    </View>
  );
};

export default index;
