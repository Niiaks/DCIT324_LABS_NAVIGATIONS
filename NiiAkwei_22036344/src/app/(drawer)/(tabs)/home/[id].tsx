import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const EventDetail = () => {
  const { title, date, description } = useLocalSearchParams();
  return (
    <View className="flex-1">
      <Text>{title}</Text>
      <Text>{date}</Text>
      <Text>{description}</Text>
    </View>
  );
};

export default EventDetail;
