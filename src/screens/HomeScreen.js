import { View, FlatList } from "react-native";
import MetalCard from "../components/MetalCard";

const metals = ["gold", "silver", "platinum", "palladium"];

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={metals}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <MetalCard
            metal={item}
            onPress={(data) =>
              navigation.navigate("Details", { metalData: data })
            }
          />
        )}
      />
    </View>
  );
}