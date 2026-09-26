import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import Header from "../components/Header";
import colors from "../configs/colors";
import { FontAwesome, FontAwesome5, Ionicons } from "@expo/vector-icons";

const windowheight = Dimensions.get("screen").height;
const windowwidth = Dimensions.get("window").width;

const DarkMode = () => {
  const [selectedMode, setselectedMode] = useState("light");

  const submitLanguge = (lang) => {
    setselectedMode(lang);
  };

  return (
    <SafeAreaView style={Styles.container}>
      <Header
        leftIconName="menu-outline"
        headerStyle={{
          borderColor: "#E6E6E6",
          borderBottomWidth: 1,
          width: "100%",
          paddingTop: -10,
        }}
      />
      <View style={Styles.heading}>
        <Text style={Styles.about}>I wanna see my app look in</Text>
      </View>
      <View style={Styles.details}>
        <TouchableOpacity
          style={Styles.contactDetails}
          onPress={() => submitLanguge("dark")}
        >
          <Ionicons name="md-moon" size={24} color="black" />
          <Text style={Styles.contactText}>Dark</Text>
          {selectedMode == "dark" ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color="green"
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.contactDetails}
          onPress={() => submitLanguge("light")}
        >
          <FontAwesome5 name="lightbulb" size={24} color="black" />
          <Text style={Styles.contactText}>Light</Text>
          {selectedMode == "light" ? (
            <FontAwesome
              name="check-circle"
              size={20}
              color="green"
              style={{ position: "absolute", right: 10 }}
            />
          ) : null}
        </TouchableOpacity>
      </View>
      <View style={{ width: "95%", position: "absolute", bottom: 25 }}>
        <TouchableOpacity
          style={{
            backgroundColor: colors.primary,
            paddingVertical: 10,
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            borderRadius: 6,
          }}
          onPress={() => alert(selectedMode)}
        >
          <Text style={{ color: "black", fontSize: 13, fontWeight: "700" }}>
            Save
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default DarkMode;

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  heading: {
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  about: {
    fontFamily: "Raleway",
    fontWeight: "700",
    fontSize: 18,
    lineHeight: 37.36,
  },
  contactText: {
    fontFamily: "Raleway",
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 28.36,
    marginLeft: 8,
  },
  details: {
    width: "100%",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
  },
  contactDetails: {
    width: "100%",
    borderBottomColor: colors.lightGrey,
    borderBottomWidth: 1,
    margin: 10,
    flexDirection: "row",
  },
});
