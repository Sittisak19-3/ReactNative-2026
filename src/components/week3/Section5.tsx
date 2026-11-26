import MyIcon from "@/components/week3/MyIcon";
import React from "react";
import { View } from "react-native";

export default function Section5() {
  return (
    <View
      style={{
        flexDirection: "row",
        marginHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderColor: "#E0E0E0",
      }}
    >
      <MyIcon title="wifi" name="wifi" size={24} color="#5DADE2" />
      <MyIcon title="coffee" name="mug-saucer" size={24} color="#5DADE2" />
      <MyIcon title="bath" name="bath" size={24} color="#5DADE2" />
      <MyIcon title="car" name="car" size={24} color="#5DADE2" />
      <MyIcon title="paw" name="paw" size={24} color="#5DADE2" />
    </View>
  );
}