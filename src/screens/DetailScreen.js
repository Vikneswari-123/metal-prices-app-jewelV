import { StyleSheet, Text, View } from "react-native";

export default function DetailScreen({ route }) {
  const { metalData } = route.params;

  if (!metalData) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>
        {metalData.name.toUpperCase()}
      </Text>

      {/* Price Card */}
      <View style={styles.priceCard}>
        <Text style={styles.priceLabel}>Current Price</Text>
        <Text style={styles.price}>
          ₹ {metalData.price.toFixed(2)}
        </Text>
      </View>

      {/* Info Cards */}
      <View style={styles.infoContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.label}>Open</Text>
          <Text style={styles.value}>
            ₹ {metalData.open.toFixed(2)}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Close</Text>
          <Text style={styles.value}>
            ₹ {metalData.close.toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Timestamp */}
      <View style={styles.timeCard}>
        <Text style={styles.label}>Last Updated</Text>
        <Text style={styles.value}>
          {new Date(metalData.timestamp).toLocaleString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  priceCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
    elevation: 3,
  },

  priceLabel: {
    fontSize: 14,
    color: "gray",
  },

  price: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 5,
  },

  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  infoCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    elevation: 2,
    alignItems: "center",
  },

  label: {
    fontSize: 14,
    color: "gray",
  },

  value: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },

  timeCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
});