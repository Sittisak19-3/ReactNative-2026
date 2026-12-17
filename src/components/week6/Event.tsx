import React, { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";

export default function Event(props: any) {
  const [events, setEvents] = useState<any[]>([]);

  const loadEvents = async () => {
    try {
      const response = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.log("ERROR:", error);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "grey", marginVertical: 5 }}>
        What's the Worst That Could Happend
      </Text>

      <FlatList
        horizontal={true}
        data={events}
        keyExtractor={(item: any) => String(item.id)}
        style={{ marginTop: 10 }}
        renderItem={({ item }: any) => {
          return (
            <View
              style={{
                marginRight: 15,
                width: 280,
                backgroundColor: "white",
                borderRadius: 10,
              }}
            >
              <Image
                style={{
                  width: "100%",
                  height: 150,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                }}
                source={{ uri: item.uri }}
              />

              <View
                style={{
                  flexDirection: "row",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderWidth: 1,
                  borderTopWidth: 0,
                  borderColor: "#dddddd",
                  padding: 10,
                }}
              >
                <View style={{ paddingRight: 12, justifyContent: "center" }}>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "red",
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                  >
                    {item.month}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      color: "grey",
                      textAlign: "center",
                    }}
                  >
                    {item.date}
                  </Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text
                    style={{ fontSize: 16, color: "#111111" }}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <Text style={{ color: "grey" }} numberOfLines={1}>
                    {item.datetime}
                  </Text>
                  <Text style={{ color: "grey" }} numberOfLines={1}>
                    {item.place}
                  </Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}