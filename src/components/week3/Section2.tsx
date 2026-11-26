import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import React from "react";
import { Text, View } from "react-native";

export default function Section2() {
  return (
    <View
      style={{
        flex: 1,
        marginTop: -25,
        marginHorizontal: 20,
        padding: 15,
        backgroundColor: "#f5f5f5",
        borderRadius: 15,
        alignItems: "center",
        elevation: 3,
      }}
    >
      <Text style={{ fontSize: 22, fontWeight: "bold", textAlign: "center" }}>
        Hilton San Francisco
      </Text>
      <View style={{ flexDirection: "row", marginVertical: 5 }}>
        <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
        <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
        <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
        <FontAwesome6 name="star" size={16} color="orange" iconStyle="solid" />
        <FontAwesome6
          name="star-half-stroke"
          size={16}
          color="orange"
          iconStyle="solid"
        />
      </View>
      <Text style={{ fontSize: 13, color: "gray", textAlign: "center" }}>
        Facilities provided may range from a modest quality mattress in a small
        room to large suites
      </Text>
    </View>
  );
}