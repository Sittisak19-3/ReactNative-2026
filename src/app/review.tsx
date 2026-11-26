import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function Review() {
  return (
    <View style={{ flex: 1, paddingTop: 110, backgroundColor: "#fff" }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60 }}
      >
        {/* แถบหัวข้อด้านบน */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>Reviews</Text>
          <Text style={{ fontSize: 16, color: "#E5634D" }}>Replay</Text>
        </View>

        {/* ส่วนสรุปคะแนน 4.7 out of 5 */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          {/* ฝั่งซ้าย: คะแนนรวม */}
          <View style={{ alignItems: "center", paddingRight: 20 }}>
            <Text style={{ fontSize: 44, color: "#E5634D", fontWeight: "400" }}>
              4.7
            </Text>
            <Text style={{ fontSize: 14, color: "gray" }}>out of 5</Text>
          </View>

          {/* ฝั่งขวา: แถบดาว 5 ระดับ */}
          <View style={{ flex: 1 }}>
            {[
              { stars: 5, width: "85%" },
              { stars: 4, width: "25%" },
              { stars: 3, width: "10%" },
              { stars: 2, width: "5%" },
              { stars: 1, width: "2%" },
            ].map((item, index) => (
              <View
                key={index}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginVertical: 2,
                }}
              >
                {/* ดาวสีเทาด้านซ้าย */}
                <View
                  style={{
                    flexDirection: "row",
                    width: 65,
                    justifyContent: "flex-end",
                    paddingRight: 8,
                  }}
                >
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <FontAwesome6
                      key={i}
                      name="star"
                      size={10}
                      color="#BDBDBD"
                      iconStyle="solid"
                      style={{ marginLeft: 1 }}
                    />
                  ))}
                </View>

                {/* หลอดคะแนน */}
                <View
                  style={{
                    flex: 1,
                    height: 6,
                    backgroundColor: "#EEEEEE",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      width: item.width as any,
                      height: "100%",
                      backgroundColor: "#E5634D",
                    }}
                  />
                </View>
              </View>
            ))}

            <Text
              style={{
                textAlign: "right",
                fontWeight: "bold",
                fontSize: 13,
                marginTop: 5,
              }}
            >
              25 Ratings
            </Text>
          </View>
        </View>

        {/* การ์ดรีวิวที่ 1 */}
        <View
          style={{
            backgroundColor: "#F5F5F5",
            borderRadius: 15,
            padding: 15,
            marginBottom: 15,
          }}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ flexDirection: "row" }}>
              <Image
                source={require("../../assets/week3/profile-2.jpg")}
                style={{ width: 50, height: 50, borderRadius: 25 }}
              />
              <View style={{ paddingLeft: 12 }}>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  Grigoriy Kozhukhov
                </Text>
                <View style={{ flexDirection: "row", marginVertical: 4 }}>
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="#CCCCCC"
                    iconStyle="solid"
                  />
                </View>
                <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                  Nice Place
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 12, color: "gray" }}>Jun 2018</Text>
          </View>

          <Text
            style={{
              fontSize: 13,
              color: "#555555",
              marginTop: 10,
              lineHeight: 18,
            }}
          >
            Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in
            Tokyo. Located in one of the uprising areas of Tokyo
          </Text>
        </View>

        {/* การ์ดรีวิวที่ 2 */}
        <View
          style={{
            backgroundColor: "#F5F5F5",
            borderRadius: 15,
            padding: 15,
          }}
        >
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ flexDirection: "row" }}>
              <Image
                source={require("../../assets/week3/profile-3.jpg")}
                style={{ width: 50, height: 50, borderRadius: 25 }}
              />
              <View style={{ paddingLeft: 12 }}>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  Ea Tipene
                </Text>
                <View style={{ flexDirection: "row", marginVertical: 4 }}>
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="orange"
                    iconStyle="solid"
                  />
                  <FontAwesome6
                    name="star"
                    size={14}
                    color="#CCCCCC"
                    iconStyle="solid"
                  />
                </View>
                <Text style={{ fontSize: 14, fontWeight: "bold" }}>
                  Great for families
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 12, color: "gray" }}>Jun 2018</Text>
          </View>

          <Text
            style={{
              fontSize: 13,
              color: "#555555",
              marginTop: 10,
              lineHeight: 18,
            }}
          >
            Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in
            Tokyo. Located in one of the uprising areas of Tokyo
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}