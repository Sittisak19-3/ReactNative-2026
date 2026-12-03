import React from "react";
import { ScrollView, View, Dimensions } from "react-native";

export default function Extra() {
  // ดึงความสูงของหน้าจอมือถือ เพื่อให้แต่ละหน้าเต็มจอพอดี
  const screenHeight = Dimensions.get("window").height;

  return (
    <ScrollView style={{ flex: 1 }}>
      {/* ส่วนที่ 1 (ภาพหน้า 73): สูง 1 หน้าจอเต็ม */}
      <View style={{ height: screenHeight, flexDirection: "column" }}>
        <View style={{ flex: 1, backgroundColor: "#FFEBB6" }} />
        <View style={{ flex: 2, flexDirection: "row" }}>
          <View style={{ flex: 1, backgroundColor: "#8BD7B1" }} />
          <View style={{ flex: 2, flexDirection: "column" }}>
            <View style={{ flex: 1, backgroundColor: "#FE706E" }} />
            <View style={{ flex: 1, flexDirection: "row" }}>
              <View style={{ flex: 1, backgroundColor: "#FFCB65" }} />
              <View style={{ flex: 1, backgroundColor: "#FE706E" }} />
            </View>
          </View>
        </View>
      </View>

      {/* ส่วนที่ 2 (ภาพหน้า 74): อยู่ต่อด้านล่าง เลื่อนขึ้นเพื่อดู */}
      <View style={{ height: screenHeight, flexDirection: "row" }}>
        <View style={{ flex: 1, backgroundColor: "#FFEBB6" }} />
        <View style={{ flex: 3, flexDirection: "column" }}>
          <View style={{ flex: 1, backgroundColor: "#8BD7B1" }} />
          <View style={{ flex: 2, flexDirection: "row" }}>
            <View style={{ flex: 1, backgroundColor: "#FE706E" }} />
            <View style={{ flex: 2, flexDirection: "column" }}>
              <View style={{ flex: 1, backgroundColor: "#FFCB65" }} />
              <View style={{ flex: 1, backgroundColor: "#FE706E" }} />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}