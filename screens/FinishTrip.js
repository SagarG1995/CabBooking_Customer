import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const FinishTrip = () => {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>FinishTrip</Text>

      <TouchableOpacity
        onPress={() => navigation.push("HomeScreen")}
        style={{
          backgroundColor: "green",
          marginTop: 10,
          paddingHorizontal: 10,
          borderRadius: 6,
          paddingVertical: 5,
        }}
      >
        <Text style={{ color: "white" }}>Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FinishTrip;
