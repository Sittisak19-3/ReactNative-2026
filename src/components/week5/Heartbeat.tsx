import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Heartbeat() {
  const [count, setCount] = useState(0);

  return (
    <View
      style={{
        flexDirection: "row",
        padding: 20,
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      <TouchableOpacity onPress={() => setCount(count + 1)}>
        <FontAwesome name="heart" size={40} color="orange" />
      </TouchableOpacity>
      <Text style={{ fontSize: 40 }}>{count}</Text>
    </View>
  );
}