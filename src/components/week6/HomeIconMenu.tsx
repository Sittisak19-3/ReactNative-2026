import React from "react";
import { View, TextInput } from "react-native";
import MyIcon from "../week3/MyIcon";

export default function HomeIconMenu() {
  return (
    <View
      style={{
        marginHorizontal: 20,
        marginTop: -25,
        padding: 20,
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 20,
        backgroundColor: "white",
      }}
    >
      {/* View ก้อนที่ 1 */}
      <View
        style={{ backgroundColor: "#eeeeee", padding: 10, borderRadius: 10 }}
      >
        <TextInput
          style={{ fontSize: 20, color: "#222222" }}
          placeholder="What're you looking for?"
          placeholderTextColor="#888888"
        />
      </View>

      {/* View ก้อนที่ 2 */}
      <View
        style={{
          flexDirection: "row",
          marginTop: 10,
          justifyContent: "space-around",
        }}
      >
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="xxx" name="question" size={30} color="orange" />
      </View>

      {/* View ก้อนที่ 3 */}
      <View
        style={{
          flexDirection: "row",
          marginTop: 10,
          justifyContent: "space-around",
        }}
      >
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="xxx" name="question" size={30} color="orange" />
        <MyIcon title="More" name="bars" size={30} color="orange" />
      </View>
    </View>
  );
}