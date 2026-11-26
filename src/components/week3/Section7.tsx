import React from "react";
import { Image, Text, View } from "react-native";

export default function Section7() {
  return (
    <View
      style={{
        marginHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderColor: "#E0E0E0",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Room Type
      </Text>
      <View style={{ flexDirection: "row" }}>
        <Image
          style={{ width: 90, height: 110, borderRadius: 12 }}
          source={require("../../../assets/week3/room-8.jpg")}
        />
        <View
          style={{
            flex: 1,
            paddingLeft: 15,
            justifyContent: "space-between",
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            Standard Twin Room
          </Text>
          <View>
            <Text style={{ fontSize: 20, color: "#E5634D", fontWeight: "bold" }}>
              $399.99
            </Text>
            <Text style={{ fontSize: 13, color: "#5DADE2", marginTop: 3 }}>
              Hurry Up! This is your last room!
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}