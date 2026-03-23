import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useMetalPrice } from "../hooks/useMetalPrice";

const colors = {
  gold: "#FFD700",
  silver: "#C0C0C0",
  platinum: "#E5E4E2",
  palladium: "#CED0DD",
};

export default function MetalCard({ metal, onPress }) {
  const { data, loading, error, refetch } = useMetalPrice(metal);

  if (loading) return <ActivityIndicator style={{ margin: 20 }} />;

  if (error) {
    return (
      <View style={{ margin: 10 }}>
        <Text>Error loading {metal}</Text>
        <Text onPress={refetch} style={{ color: "blue" }}>
          Retry
        </Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => onPress(data)}
      style={{
        padding: 20,
        margin: 10,
        borderRadius: 10,
        backgroundColor: colors[metal],
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        {data.name.toUpperCase()}
      </Text>

      <Text>₹ {data.price.toFixed(2)}</Text>

      <Text>
        Updated: {new Date(data.timestamp).toLocaleTimeString()}
      </Text>
    </TouchableOpacity>
  );
}