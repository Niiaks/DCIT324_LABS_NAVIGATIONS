import { courses as course } from "@/data/courses";
import { FlatList, Text, View } from "react-native";
const courses = () => {
  return (
    <View>
      <FlatList
        data={course}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.code}</Text>
            <Text>{item.title}</Text>
            <Text>{item.credits}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default courses;
