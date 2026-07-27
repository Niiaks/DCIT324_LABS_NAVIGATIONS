import { timetable as timetables } from "@/data/timetable";
import { FlatList, Text, View } from "react-native";
const timetable = () => {
  return (
    <View>
      <FlatList
        data={timetables}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text>{item.time}</Text>
            <Text>{item.course}</Text>
            <Text>{item.location}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default timetable;
