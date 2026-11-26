import { Text, TouchableOpacity, View } from "react-native";

export default function Section8() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 15,
      }}
    >
      <View style={{ flexDirection: "column" }}>
        <Text style={{ fontSize: 12, color: "gray" }}>Price</Text>
        <Text style={{ fontSize: 20, color: "#E5634D", fontWeight: "bold" }}>
          $399.99
        </Text>
        <Text style={{ fontSize: 12, color: "gray" }}>AVG/Night</Text>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: "#E5634D",
          paddingVertical: 12,
          paddingHorizontal: 25,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
          Book Now
        </Text>
      </TouchableOpacity>
    </View>
  );
}
