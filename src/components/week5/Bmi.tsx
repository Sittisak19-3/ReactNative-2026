import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Keyboard } from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("24.22");
  const [description, setDescription] = useState("Normal");

  const onPressButton = () => {
    Keyboard.dismiss();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    let output = w / ((h / 100) * (h / 100));
    setBmi(output.toFixed(2));

    if (output < 18.5) {
      setDescription("Underweight");
    } else if (output >= 18.5 && output <= 24.9) {
      setDescription("Normal");
    } else if (output >= 25 && output <= 29.9) {
      setDescription("Overweight");
    } else if (output >= 30 && output <= 34.9) {
      setDescription("Obese");
    } else {
      setDescription("Extremely Obese");
    }
  };

  return (
    <View>
      {/* แถวที่ 1: Weight */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Weight (kg.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Weight ..."
          value={weight}
          onChangeText={(newWeight) => setWeight(newWeight)}
        />
      </View>

      {/* แถวที่ 2: Height */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 20 }}>Height (cm.)</Text>
        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Height ..."
          value={height}
          onChangeText={(newHeight) => setHeight(newHeight)}
        />
      </View>

      {/* แถวที่ 3: ผลลัพธ์ BMI และเกณฑ์ */}
      <View style={{ flexDirection: "row", marginVertical: 20 }}>
        <View
          style={{
            backgroundColor: "white",
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ fontSize: 25 }}>{bmi}</Text>
        </View>
        <View
          style={{
            backgroundColor: "white",
            flex: 1,
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: 10,
          }}
        >
          <Text style={{ fontSize: 25, textAlign: "center" }}>
            {description}
          </Text>
        </View>
      </View>

      {/* แถวที่ 4: ปุ่ม Calculate */}
      <TouchableOpacity onPress={onPressButton}>
        <View
          style={{ padding: 20, backgroundColor: "blue", borderRadius: 40 }}
        >
          <Text style={{ fontSize: 30, textAlign: "center", color: "white" }}>
            Calculate
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}