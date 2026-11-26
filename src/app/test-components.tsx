import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import React from "react";
import {
  Alert,
  Button,
  Image,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function TestComponent() {
  return (
    <View style={{ flex: 1, paddingTop: 110, backgroundColor: "#fff" }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 10,
          paddingBottom: 100,
        }}
      >
        {/* 1. Text */}
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
          Hello World
        </Text>

        {/* 2. TextInput */}
        <TextInput
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={30}
          multiline={false}
          placeholder="Please enter your email"
          returnKeyType="next"
          onChangeText={(text) => {}}
          defaultValue="Default text"
          style={{
            borderWidth: 1,
            borderColor: "gray",
            padding: 10,
            marginBottom: 15,
            borderRadius: 5,
          }}
        />

        {/* 3. Button */}
        <Button
          title="Press me"
          onPress={() => Alert.alert("Simple Button pressed")}
          color="#665544"
        />

        {/* 4. Image (URI & Base64) */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 25,
          }}
        >
          <Image
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
            style={{ width: 50, height: 50 }}
          />
          <Image
            source={{
              uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAZCAYAAAA60TAQAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==",
            }}
            style={{ width: 50, height: 50 }}
          />
        </View>

        {/* 5. Image Trick : Rounded */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 25,
          }}
        >
          <Image
            style={{ width: 100, height: 50 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
          <Image
            style={{ width: 100, height: 100 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
          <Image
            style={{ width: 100, height: 100, borderRadius: 100 / 2 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
        </View>

        {/* 6. Image Trick : Full width */}
        <View style={{ flexDirection: "row", marginTop: 25 }}>
          <Image
            style={{ flex: 1, resizeMode: "cover", aspectRatio: 3 / 2 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
        </View>
        <View style={{ flexDirection: "row", marginTop: 20 }}>
          <Image
            style={{ flex: 1, resizeMode: "cover", aspectRatio: 16 / 4 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
        </View>
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
            backgroundColor: "gray",
          }}
        >
          <Image
            style={{ flex: 1, resizeMode: "contain", aspectRatio: 16 / 4 }}
            source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          />
        </View>

        {/* 7. Icon: FontAwesome6 & Text Icon */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            alignItems: "center",
            marginTop: 30,
          }}
        >
          <FontAwesome6
            name="heart"
            size={32}
            color="orange"
            iconStyle="solid"
          />

          <View
            style={{
              height: 50,
              width: 50,
              borderRadius: 50 / 2,
              backgroundColor: "red",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 15, color: "white" }}>หัวใจ</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}